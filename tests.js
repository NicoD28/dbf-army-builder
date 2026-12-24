/**
 * tests.js — suite de tests du DBF Army Builder.
 *
 *   node tests.js            teste les deux versions
 *   node tests.js v9         teste seulement dbf-list-builder-v9.html
 *
 * Aucune dépendance : un DOM minimal est simulé, puis le JavaScript du fichier
 * HTML est exécuté tel quel dans un bac à sable. Les tests vérifient donc le
 * vrai code de l'application, pas une copie.
 *
 * Code de sortie 0 si tout passe, 1 sinon.
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const DIR = __dirname;
const V8 = "dbf-list-builder-v8.html";
const V9 = "dbf-list-builder-v9.html";

const sha = txt => crypto.createHash("sha1").update(txt, "utf8").digest("hex").slice(0, 12);

// Empreintes du roster produit par la v8 d'origine, avant extraction du noyau.
// Référence figée : toute divergence signale un changement du texte exporté.
const ROSTER_GOLDEN = {
  necromancer: "e27381f24038",
  necromancer_small: "afc0fc7a0d43",
  legendary_northmen_small: "25f0f20851d9",
  legendary_northmen: "9a392ff38958",
  war_of_the_roses_king: "358cc62d3bc3",
  celts_of_legend_small: "c0241ad85029",
  celts_of_legend: "55b26977a17c",
  sea_people_i_28: "9220f7a105d5",
  vampire_lords: "2b3fc77ca4fc",
  gallic_celts_dba: "2434e9f89609",
};

/* ============================================================
   DOM minimal
   ============================================================ */
const ELEMENT_IDS = [
  "armySelector", "deleteArmyBtn", "armyName", "armySize", "armyEra", "pointsLimit",
  "aggression", "terrain", "freeNotes", "armyNoteBanner", "standardContainer",
  "mythicContainer", "totalPointsDisplay", "budgetLimitDisplay", "remainingPointsDisplay",
  "totalStandsDisplay", "standardSubTotal", "mythicSubTotal", "rosterOutput", "copyFeedback",
  // v9 uniquement
  "themeBtn", "budgetFill", "validationPanel", "toast", "standardCount", "mythicCount",
];

function makeEl(id) {
  const classes = new Set();
  const el = {
    id, value: "", textContent: "", innerText: "", innerHTML: "",
    className: "", selected: false, scrollHeight: 20,
    style: {}, children: [],
    appendChild(c) { this.children.push(c); },
    addEventListener() {},
    select() {}, click() {},
    classList: {
      add: c => classes.add(c),
      remove: c => classes.delete(c),
      toggle: c => (classes.has(c) ? classes.delete(c) : classes.add(c)),
      contains: c => classes.has(c),
    },
    _classes: classes,
  };
  return el;
}

/**
 * Charge dbf-armies.js puis le script de l'application dans un bac à sable neuf.
 * Les `let`/`const` de premier niveau restent dans la portée lexicale du script :
 * on les ré-expose via un petit fragment ajouté à la fin.
 */
function loadApp(fileName) {
  const els = {};
  ELEMENT_IDS.forEach(id => (els[id] = makeEl(id)));

  const store = {};
  // en navigateur, window.localStorage et localStorage sont le MÊME objet :
  // le stub doit refléter ça, sinon le noyau écrit dans le vide
  const localStorageStub = {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
  };
  const sandbox = {
    console: { log() {}, warn() {}, error() {} },
    window: {
      matchMedia: () => ({ matches: false }),
      addEventListener() {},
      localStorage: localStorageStub,
      innerWidth: 1280,
      innerHeight: 900,
    },
    document: {
      getElementById: id => els[id] || null,
      querySelector: sel => (sel === ".source-banner" ? els.armyNoteBanner : null),
      createElement: tag => makeEl("<" + tag + ">"),
      documentElement: {
        _attrs: {},
        setAttribute(k, v) { this._attrs[k] = v; },
        getAttribute(k) { return this._attrs[k]; },
      },
    },
    localStorage: localStorageStub,
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    Blob: function Blob(parts) { this.parts = parts; },
    URL: { createObjectURL: () => "blob:stub", revokeObjectURL() {} },
    FileReader: function FileReader() {},
    setTimeout: () => 0,
    clearTimeout: () => {},
    Promise, Math, JSON, Number, String, Boolean, Array, Object, Date,
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  // même ordre de chargement que les pages : catalogue -> noyau -> armées
  const html = fs.readFileSync(path.join(DIR, fileName), "utf8");
  ["dbf-catalog.js", "dbf-core.js", "dbf-armies.js"].forEach(dep => {
    if (!html.includes('src="' + dep + '"')) return;   // la v8 peut ne pas les charger
    vm.runInContext(fs.readFileSync(path.join(DIR, dep), "utf8"), sandbox, { filename: dep });
  });
  // la v9 a un petit script d'amorçage du thème dans <head> : on prend le plus gros bloc
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(m => m[1])
    .sort((a, b) => b.length - a.length)[0];

  const probe = `
    ;globalThis.__state = {
      get troops() { return troops; },
      get currentArmyId() { return currentArmyId; },
      get armyLibrary() { return armyLibrary; },
      BUILTIN_ARMIES, DBF_TROOP_CATALOG, DBF_TRAIT_CATALOG,
    };`;
  vm.runInContext(inline + probe, sandbox, { filename: fileName });

  // accès unifié : state d'abord (valeurs vivantes), puis fonctions globales
  const S = new Proxy({}, {
    get: (_, k) => (k in sandbox.__state ? sandbox.__state[k] : sandbox[k]),
  });

  return { S, els, store, sandbox, html };
}

/* ============================================================
   Mini-runner
   ============================================================ */
function createRunner(title) {
  let passed = 0;
  const failures = [];
  console.log("\n\x1b[1m" + title + "\x1b[0m");

  return {
    section(name) { console.log("\n  " + name); },
    check(label, condition, detail) {
      if (condition) {
        passed++;
        console.log("    \x1b[32mok\x1b[0m   " + label);
      } else {
        failures.push(title + " › " + label);
        console.log("    \x1b[31mFAIL\x1b[0m " + label +
          (detail !== undefined ? "  → " + detail : ""));
      }
    },
    result() { return { passed, failures }; },
  };
}

/* ============================================================
   Suite commune (v8 et v9 doivent se comporter à l'identique)
   ============================================================ */
async function sharedSuite(fileName) {
  const r = createRunner(fileName);
  const { S, els, store, sandbox } = loadApp(fileName);
  const { check, section } = r;

  section("Démarrage");
  check("une armée est ouverte", S.currentArmyId === "necromancer", S.currentArmyId);
  check("les troupes sont chargées", S.troops.length > 0);
  check("10 armées officielles", Object.keys(S.BUILTIN_ARMIES).length === 10);
  check("le tableau de bord est calculé", els.totalPointsDisplay.textContent !== "");
  check("l'aperçu du roster est écrit", els.rosterOutput.value.includes("ARMY:"));
  check("les cartes sont rendues",
    els.mythicContainer.children.length > 0 || els.mythicContainer.innerHTML.length > 0);

  section("switchArmy atteint bien render() et populateSelector()");
  els.armySelector.children.length = 0;
  S.switchArmy("celts_of_legend");
  check("l'armée a changé", S.currentArmyId === "celts_of_legend");
  check("le sélecteur est repeuplé", els.armySelector.children.length === 10,
    els.armySelector.children.length);

  section("Calcul des points");
  const first = S.troops[0];
  const before = Number(els.totalPointsDisplay.textContent);
  S.changeTroopQty(0, 1);
  check("+1 ajoute exactement le coût unitaire",
    Number(els.totalPointsDisplay.textContent) === before + Number(first.cost),
    before + " → " + els.totalPointsDisplay.textContent + " (coût " + first.cost + ")");
  S.changeTroopQty(0, -1);
  check("-1 revient au total initial", Number(els.totalPointsDisplay.textContent) === before);

  section("Sauvegarder par-dessus une armée officielle ne la détruit pas");
  const builtinId = S.currentArmyId;
  const builtinName = S.armyLibrary[builtinId].name;
  els.armyName.value = "Variante Celte";
  S.saveCurrentToLibrary();
  check("l'armée officielle existe toujours",
    S.armyLibrary[builtinId] && S.armyLibrary[builtinId].builtin === true);
  check("elle a gardé son nom", S.armyLibrary[builtinId].name === builtinName);
  check("la copie a un nouvel id", S.currentArmyId !== builtinId, S.currentArmyId);
  check("la copie est custom", S.armyLibrary[S.currentArmyId].builtin === false);
  check("la copie porte le nouveau nom", S.armyLibrary[S.currentArmyId].name === "Variante Celte");
  check("le localStorage ne contient que des armées custom",
    Object.values(JSON.parse(store["dbf_army_library_v1"])).every(a => !a.builtin));

  section("Re-sauvegarder une armée custom la met à jour sur place");
  const customId = S.currentArmyId;
  els.armyName.value = "Variante Celte v2";
  S.saveCurrentToLibrary();
  check("le même id est réutilisé", S.currentArmyId === customId, S.currentArmyId);
  check("le nom est mis à jour", S.armyLibrary[customId].name === "Variante Celte v2");

  section("Suppression sans id en dur");
  S.deleteSelectedArmy();
  check("l'armée custom est supprimée", !S.armyLibrary[customId]);
  check("bascule sur une armée existante", Boolean(S.armyLibrary[S.currentArmyId]),
    S.currentArmyId);

  section("selectCatalogType choisit la bonne moitié du catalogue");
  S.addTroop(true);
  const mythicIdx = S.troops.length - 1;
  S.selectCatalogType(mythicIdx, "Behemoth (Solid)");
  const mythicEntry = S.DBF_TROOP_CATALOG.find(i => i.label === "Behemoth (Solid)" && i.mythic);
  check("une ligne mythique prend le coût mythique",
    S.troops[mythicIdx].cost === mythicEntry.cost);
  S.addTroop(false);
  const stdIdx = S.troops.length - 1;
  S.selectCatalogType(stdIdx, "Behemoth (Solid)");
  const stdEntry = S.DBF_TROOP_CATALOG.find(i => i.label === "Behemoth (Solid)" && !i.mythic);
  check("une ligne standard prend le coût standard",
    S.troops[stdIdx].cost === stdEntry.cost);

  section("Bornage des quantités d'options");
  S.addSubOption(stdIdx);
  const sub = S.troops[stdIdx].subs[0];
  S.changeSubQty(stdIdx, 0, -1);
  check("ne descend pas sous 0", sub.qty === 0);
  S.changeSubQty(stdIdx, 0, 1);
  check("s'incrémente", sub.qty === 1);
  S.changeSubQty(stdIdx, 0, 1);
  check("ne dépasse pas le max", sub.qty === sub.max, sub.qty + " / max " + sub.max);

  section("isCustom retiré à l'export");
  check("la ligne est marquée custom en mémoire", S.troops[stdIdx].isCustom === true);
  const cleaned = S.stripCustomFlags(S.troops);
  check("la copie nettoyée n'a plus isCustom", cleaned.every(t => !("isCustom" in t)));
  check("les options aussi",
    cleaned.every(t => (t.subs || []).every(s => !("isCustom" in s))));
  check("l'original n'est pas modifié", S.troops[stdIdx].isCustom === true);

  section("Données des catalogues");
  check("aucune parenthèse non fermée",
    !S.DBF_TROOP_CATALOG.some(i => i.label.includes("(Solid ")));
  check("pas de faute « Kight »", !S.DBF_TRAIT_CATALOG.some(i => i.type === "Kight"));
  check("Great Beast → Beast a bien le type Beast",
    S.DBF_TRAIT_CATALOG.find(i => i.label === "Change Great Beast to Beast").type === "Beast");
  check("Spear → Blades a bien le type Blades",
    S.DBF_TRAIT_CATALOG.find(i => i.label === "Change Spear to Blades").type === "Blades");
  const seen = new Set();
  const dupes = S.DBF_TROOP_CATALOG.filter(i => {
    const key = i.label + "|" + Boolean(i.mythic);
    if (seen.has(key)) return true;
    seen.add(key);
    return false;
  });
  check("aucun label dupliqué dans une même moitié", dupes.length === 0,
    dupes.map(d => d.label).join(", "));

  section("Annuler l'enregistrement du fichier ne promeut rien");
  S.switchArmy(Object.keys(S.armyLibrary)[0]);
  els.armyName.value = "À promouvoir";
  S.saveCurrentToLibrary();
  const toPromote = S.currentArmyId;
  const builtinsBefore = Object.keys(S.BUILTIN_ARMIES).length;
  sandbox.window.showSaveFilePicker = () => {
    const e = new Error("annulé");
    e.name = "AbortError";
    return Promise.reject(e);
  };
  await S.saveToArmiesFile();
  check("l'armée custom a survécu", Boolean(S.armyLibrary[toPromote]));
  check("elle est toujours sélectionnée", S.currentArmyId === toPromote);
  check("aucune nouvelle armée officielle",
    Object.keys(S.BUILTIN_ARMIES).length === builtinsBefore);
  check("rien n'est persisté comme officiel",
    !Object.values(JSON.parse(store["dbf_army_library_v1"])).some(a => a.builtin));

  section("Une écriture réussie promeut bien l'armée");
  let written = null;
  sandbox.window.showSaveFilePicker = () => Promise.resolve({
    createWritable: () => Promise.resolve({
      write: c => { written = c; return Promise.resolve(); },
      close: () => Promise.resolve(),
    }),
  });
  await S.saveToArmiesFile();
  check("le fichier est généré", written && written.includes("window.DBF_BUILTIN_ARMIES"));
  check("l'armée devient officielle", S.armyLibrary[S.currentArmyId].builtin === true);
  check("l'ancienne entrée custom est retirée", !S.armyLibrary[toPromote]);
  check("une seule armée ajoutée",
    Object.keys(S.BUILTIN_ARMIES).length === builtinsBefore + 1);
  check("aucun isCustom dans le fichier écrit", !written.includes("isCustom"));

  section("Éditer une armée officielle puis l'enregistrer ne crée pas de doublon");
  const countBefore = Object.keys(S.BUILTIN_ARMIES).length;
  S.switchArmy("necromancer");
  els.armyName.value = S.armyLibrary["necromancer"].name;
  S.changeTroopQty(0, 1);
  written = null;
  await S.saveToArmiesFile();
  check("aucun doublon créé", Object.keys(S.BUILTIN_ARMIES).length === countBefore,
    Object.keys(S.BUILTIN_ARMIES).length + " vs " + countBefore);
  check("l'id d'origine est conservé", S.currentArmyId === "necromancer", S.currentArmyId);
  check("l'armée officielle est mise à jour sur place",
    S.BUILTIN_ARMIES["necromancer"].troops[0].qty === S.troops[0].qty);
  check("aucune copie « Saved » résiduelle",
    Object.keys(S.armyLibrary).filter(k => !S.armyLibrary[k].builtin).length === 0);
  check("le fichier contient toujours la clé d'origine", written.includes('"necromancer"'));

  section("Une troupe sans tableau subs ne casse pas l'affichage");
  S.armyLibrary["test_casse"] = {
    id: "test_casse", builtin: false, name: "Cassée", limit: 100, aggression: 0, terrain: "",
    troops: [{
      id: "x", mythic: false, name: "Sans subs", type: "Blades Bd (Solid)",
      min: 0, max: 4, cost: 6, qty: 2,
    }],
  };
  let threw = null;
  try { S.switchArmy("test_casse"); } catch (e) { threw = e.message; }
  check("switchArmy ne lève pas d'erreur", threw === null, threw);
  check("les points sont calculés", String(els.totalPointsDisplay.textContent) === "12",
    els.totalPointsDisplay.textContent);
  check("subs est normalisé en []", Array.isArray(S.troops[0].subs));

  return r.result();
}

/* ============================================================
   Suite spécifique à la v9
   ============================================================ */
function v9Suite() {
  const r = createRunner(V9 + "  (interface)");
  const { S, els, sandbox, store } = loadApp(V9);
  const { check, section } = r;

  section("Sélecteur de catalogue : contenu proposé");
  S.switchArmy("necromancer");
  S.addTroop(false);
  const stdIdx = S.troops.length - 1;
  S.addTroop(true);
  const mythIdx = S.troops.length - 1;

  const stdItems = S.catalogItems("troop", S.troops[stdIdx].mythic);
  const mythItems = S.catalogItems("troop", S.troops[mythIdx].mythic);
  const traitItems = S.catalogItems("trait");
  check("liste standard remplie", stdItems.length > 0, stdItems.length);
  check("liste mythique remplie", mythItems.length > 0, mythItems.length);
  check("liste des traits remplie", traitItems.length > 0, traitItems.length);
  check("standard + mythique = catalogue complet",
    stdItems.length + mythItems.length === S.DBF_TROOP_CATALOG.length);
  check("aucune entrée mythique côté standard",
    !stdItems.some(i => i.label === "Dragon Dg (Solid)"));
  check("le coût accompagne chaque entrée",
    stdItems.every(i => /\d+ pts$/.test(i.hint)));
  check("le modificateur accompagne chaque trait",
    traitItems.every(i => /^[+-]?\d+ pts$/.test(i.hint)));

  section("Sans frappe, TOUT est visible (le défaut de <datalist>)");
  check("requête vide → liste entière",
    S.filterCatalogItems(stdItems, "").length === stdItems.length);
  check("espaces seuls → liste entière",
    S.filterCatalogItems(stdItems, "   ").length === stdItems.length);
  check("null/undefined → liste entière",
    S.filterCatalogItems(stdItems, null).length === stdItems.length);
  const typed = S.filterCatalogItems(stdItems, "knight");
  check("une frappe filtre", typed.length > 0 && typed.length < stdItems.length,
    typed.length + " / " + stdItems.length);
  check("le filtre est insensible à la casse",
    S.filterCatalogItems(stdItems, "KNIGHT").length === typed.length);
  check("mots multiples dans n'importe quel ordre",
    S.filterCatalogItems(stdItems, "fast skirm").some(i => /Skirmishers/i.test(i.label)));
  check("aucune correspondance → liste vide",
    S.filterCatalogItems(stdItems, "zzzzz").length === 0);

  section("Le suffixe de coût est retiré à la sélection");
  S.addTroop(false);
  const idx = S.troops.length - 1;
  S.selectCatalogType(idx, "Knights Kn (Solid)   ·   5 pts");
  check("le type stocké est propre", S.troops[idx].type === "Knights Kn (Solid)",
    JSON.stringify(S.troops[idx].type));
  check("le coût est appliqué", S.troops[idx].cost === 5, S.troops[idx].cost);
  S.selectCatalogType(idx, "Blades Bd (Solid)");
  check("une valeur sans suffixe fonctionne aussi",
    S.troops[idx].type === "Blades Bd (Solid)" && S.troops[idx].cost === 6);
  S.addSubOption(idx);
  S.selectCatalogTrait(idx, 0, "Upgrade to Elite   ·   +2 pts");
  check("le modificateur est appliqué", S.troops[idx].subs[0].mod === 2);
  check("le type du trait est appliqué", S.troops[idx].subs[0].type === "Elite");
  check("l'intitulé par défaut est rempli", S.troops[idx].subs[0].name === "Upgrade to Elite",
    JSON.stringify(S.troops[idx].subs[0].name));

  // L'intitulé doit SUIVRE aux changements suivants, pas se figer au premier.
  S.selectCatalogTrait(idx, 0, "Upgrade to Fear");
  check("l'intitulé suit un 2e changement de trait",
    S.troops[idx].subs[0].name === "Upgrade to Fear", S.troops[idx].subs[0].name);
  S.selectCatalogTrait(idx, 0, "Upgrade to Barding");
  check("et un 3e", S.troops[idx].subs[0].name === "Upgrade to Barding",
    S.troops[idx].subs[0].name);
  check("le modificateur suit aussi", S.troops[idx].subs[0].mod === 1);

  // ... mais un intitulé rédigé à la main, ou venant du fichier d'armées,
  // ne doit jamais être écrasé.
  S.troops[idx].subs[0].name = "Mon intitulé à moi";
  S.selectCatalogTrait(idx, 0, "Upgrade to Elite");
  check("un intitulé rédigé est préservé",
    S.troops[idx].subs[0].name === "Mon intitulé à moi", S.troops[idx].subs[0].name);
  check("mais le trait change bien", S.troops[idx].subs[0].type === "Elite" &&
    S.troops[idx].subs[0].mod === 2);

  check("le séparateur n'existe dans aucun label",
    !S.DBF_TROOP_CATALOG.concat(S.DBF_TRAIT_CATALOG).some(i => i.label.includes("·")));

  section("Saisie libre");
  S.selectCatalogType(idx, "Ma troupe maison");
  check("le texte libre est conservé", S.troops[idx].type === "Ma troupe maison");
  check("le coût ne bouge pas hors catalogue", S.troops[idx].cost === 6, S.troops[idx].cost);
  const modAvant = S.troops[idx].subs[0].mod;
  S.selectCatalogTrait(idx, 0, "Mon trait maison");
  check("texte libre accepté sur un trait",
    S.troops[idx].subs[0].type === "Mon trait maison", S.troops[idx].subs[0].type);
  check("le modificateur ne bouge pas hors catalogue",
    S.troops[idx].subs[0].mod === modAvant, S.troops[idx].subs[0].mod + " vs " + modAvant);

  section("Une option venant du fichier d'armées garde sa formulation");
  // Cas réel : les armées officielles ont des intitulés détaillés
  // (« Upgrade Mage (per Level, Mage level 2 to 5) ») que changer de trait
  // ne doit pas remplacer par le libellé générique du catalogue.
  S.switchArmy("necromancer");
  const intituleFichier = S.troops[0].subs[0].name;
  check("l'intitulé du fichier n'est pas un libellé de catalogue",
    !S.DBF_TRAIT_CATALOG.some(i => i.label === intituleFichier), intituleFichier);
  S.selectCatalogTrait(0, 0, "Upgrade to Fear");
  check("il est préservé après changement de trait",
    S.troops[0].subs[0].name === intituleFichier, S.troops[0].subs[0].name);
  check("mais le trait change bien", S.troops[0].subs[0].type === "Fear" &&
    S.troops[0].subs[0].mod === 1);

  section("Le catalogue est accessible sur TOUTE ligne");
  // Regression : le sélecteur avait été restreint aux lignes ajoutées dans
  // l'app, ce qui empêchait de changer le type d'une unité déjà présente —
  // il fallait en créer une nouvelle pour retrouver la liste.
  S.switchArmy("necromancer");
  const pickers = (els.mythicContainer.innerHTML.match(/pickerOpen\(this, 'troop'/g) || []).length;
  check("chaque unité existante ouvre le sélecteur",
    pickers === S.troops.length, pickers + " sélecteurs pour " + S.troops.length + " unités");
  const traitPickers = (els.mythicContainer.innerHTML.match(/pickerOpen\(this, 'trait'/g) || []).length;
  const nbSubs = S.troops.reduce((n, t) => n + t.subs.length, 0);
  check("chaque option existante ouvre le sélecteur de traits",
    traitPickers === nbSubs, traitPickers + " sélecteurs pour " + nbSubs + " options");
  check("plus aucun <datalist> dans la page",
    !els.mythicContainer.innerHTML.includes("list=\"catalog"));

  section("Changer le type d'une unité existante applique son coût");
  const avant = { type: S.troops[2].type, cost: S.troops[2].cost };
  S.selectCatalogType(2, "Dragon Dg (Solid)");
  check("le type est remplacé", S.troops[2].type === "Dragon Dg (Solid)", S.troops[2].type);
  check("le coût suit le catalogue", S.troops[2].cost === 15,
    avant.cost + " -> " + S.troops[2].cost);
  check("sans passer par l'ajout d'une nouvelle ligne", S.troops.length === 11, S.troops.length);

  section("Panneau de validation");
  S.troops[S.troops.length - 1].min = 2;
  S.troops[S.troops.length - 1].qty = 1;
  S.render();
  check("quantité sous le minimum signalée",
    els.validationPanel.innerHTML.includes("minimum is 2"));
  check("le panneau est visible", els.validationPanel.classList.contains("show"));
  S.troops[S.troops.length - 1].qty = 3;
  S.troops[S.troops.length - 1].max = 4;
  S.render();
  check("panneau masqué quand tout est conforme",
    !els.validationPanel.classList.contains("show"));
  els.pointsLimit.value = 1;
  S.recalculate();
  check("dépassement de budget signalé",
    els.validationPanel.innerHTML.includes("Over the points limit"));
  check("jauge en rouge", els.budgetFill.className.includes("over"));
  check("jauge plafonnée à 100 %", els.budgetFill.style.width === "100%");

  section("Thème");
  S.applyTheme("dark");
  check("le thème est appliqué",
    sandbox.document.documentElement.getAttribute("data-theme") === "dark");
  check("le thème est mémorisé", store["dbf_theme_v1"] === "dark");
  check("l'icône est un SVG (pas un glyphe de police)",
    els.themeBtn.innerHTML.includes("<svg"));
  S.toggleTheme();
  check("la bascule inverse le thème",
    sandbox.document.documentElement.getAttribute("data-theme") === "light");

  section("Adaptations tactiles");
  const html = fs.readFileSync(path.join(DIR, V9), "utf8");
  check("viewport gère les encoches", html.includes("viewport-fit=cover"));
  check("marges de sécurité (env safe-area)", html.includes("env(safe-area-inset-left)"));
  check("bloc dédié au pointeur grossier", html.includes("@media (pointer: coarse)"));
  // Le bloc tactile principal est le dernier « @media (pointer: coarse) » :
  // le premier ne concerne que le sélecteur de catalogue.
  const coarse = html.slice(html.lastIndexOf("@media (pointer: coarse)"));
  check("règle 16px présente au doigt", /font-size: 16px/.test(coarse));
  // Piège de spécificité : .input (0,1,0) bat input (0,0,1). Sans les classes,
  // les champs de métadonnées restaient à 13px et iOS zoomait au focus.
  const sixteen = coarse.slice(0, coarse.indexOf("font-size: 16px"));
  [".input", ".select", ".cell-input", ".mini"].forEach(cls => {
    check("iOS ne zoome pas sur " + cls, sixteen.includes(cls), sixteen.slice(-160));
  });
  check("cibles tactiles élargies à 44px", /width: 44px/.test(coarse));
  const numberInputs = (html.match(/type="number"/g) || []).length;
  const numericModes = (html.match(/inputmode="numeric"/g) || []).length;
  check("clavier numérique sur tous les champs nombre",
    numberInputs > 0 && numericModes === numberInputs, numericModes + " / " + numberInputs);
  check("le bouton d'écriture fichier est masquable", html.includes('id="saveToFileBtn"'));
  check("masqué seulement si tactile ET sans API d'écriture",
    html.includes("isTouchPrimary() && !canWriteLibraryFile()"));
  check("le noyau expose les capacités plateforme",
    typeof S.canWriteLibraryFile === "function" && typeof S.isTouchPrimary === "function");

  section("Repli téléchargement : l'utilisateur est informé");
  // Firefox et Safari ne supportent pas l'API File System Access (position
  // Mozilla : rejetée comme « harmful »). Aucune API web ne permet alors
  // d'écraser un fichier : le suffixe (1), (2) vient du navigateur. L'app
  // doit expliquer le réglage qui rétablit l'écrasement, et le faire dans un
  // avis persistant — un toast de 2,6s ne suffit pas à lire des instructions.
  check("un avis persistant existe", typeof S.showNotice === "function");
  check("il est refermable", typeof S.closeNotice === "function");
  const pageHtml = fs.readFileSync(path.join(DIR, V9), "utf8");
  check("le repli ouvre un avis, pas un toast",
    /showNotice\("Downloaded — this browser cannot overwrite/.test(pageHtml));
  check("le réglage navigateur est indiqué",
    pageHtml.includes("Always ask you where to save files"));
  check("le comportement de Chrome est précisé",
    /Chrome and Edge write the file in place/.test(pageHtml));

  section("Retour utilisateur");
  S.showFeedback("message de test");
  check("le toast affiche le message", els.toast.textContent === "message de test");
  check("le toast est visible", els.toast.classList.contains("show"));

  return r.result();
}

/* ============================================================
   Non-régression du roster exporté

   Sur un chargement NEUF : les suites précédentes modifient des armées,
   l'empreinte doit porter sur l'état d'origine du fichier.
   ============================================================ */
function rosterSuite(fileName) {
  const r = createRunner(fileName + "  (roster)");
  const { check, section } = r;

  section("Texte identique à la version d'avant l'extraction du noyau");
  Object.keys(ROSTER_GOLDEN).forEach(id => {
    const { S, els } = loadApp(fileName);     // sandbox neuf par armée
    S.switchArmy(id);
    const got = sha(els.rosterOutput.value);
    check(id, got === ROSTER_GOLDEN[id], got + " au lieu de " + ROSTER_GOLDEN[id]);
  });

  return r.result();
}

/* ============================================================
   Installation et hors-ligne (PWA)
   ============================================================ */
function pwaSuite() {
  const r = createRunner("PWA  (installable / hors-ligne)");
  const { check, section } = r;
  const read = f => fs.readFileSync(path.join(DIR, f), "utf8");
  const exists = f => fs.existsSync(path.join(DIR, f));

  section("Fichiers requis");
  ["manifest.webmanifest", "sw.js", "icon-192.png", "icon-512.png"].forEach(f =>
    check(f + " présent", exists(f)));

  section("Manifest");
  let manifest = null;
  try { manifest = JSON.parse(read("manifest.webmanifest")); } catch (e) { /* signalé juste après */ }
  check("JSON valide", manifest !== null);
  if (manifest) {
    check("nom court (≤ 12 car. pour l'écran d'accueil)",
      manifest.short_name && manifest.short_name.length <= 12, manifest.short_name);
    check("mode application (standalone)", manifest.display === "standalone");
    check("start_url pointe sur un fichier existant",
      exists(manifest.start_url.replace("./", "")), manifest.start_url);
    check("icône maskable fournie (Android)",
      manifest.icons.some(i => String(i.purpose || "").includes("maskable")));
    manifest.icons.forEach(i =>
      check("icône présente — " + i.src, exists(i.src.replace("./", ""))));
    check("couleur de thème = accent de l'app", manifest.theme_color === "#2563eb");
  }

  section("Service worker");
  const sw = read("sw.js");
  // Les commentaires sont retirés : ils parlent de localStorage pour expliquer
  // précisément qu'on n'y touche pas, et feraient échouer le contrôle suivant.
  const swCode = sw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  check("version de cache déclarée", /CACHE_VERSION\s*=/.test(swCode));
  // Sans waitUntil, le navigateur peut arrêter le worker dès que la réponse du
  // cache est délivrée, ce qui tue la requête de rafraîchissement en vol : la
  // mise à jour n'arrive alors JAMAIS, quel que soit le nombre de rechargements.
  check("la requête d'arrière-plan est protégée par waitUntil",
    /event\.waitUntil\(fromNetwork\)/.test(sw));
  // Sans "no-cache", cette même requête peut être servie par le cache HTTP du
  // navigateur (GitHub Pages renvoie max-age=600) et reconduire la version périmée.
  check("la requête d'arrière-plan revalide auprès du serveur",
    /fetch\(request,\s*\{\s*cache:\s*"no-cache"\s*\}\)/.test(sw));
  check("ancien cache purgé à l'activation", sw.includes("caches.delete"));
  check("les requêtes non-GET sont ignorées", sw.includes('request.method !== "GET"'));
  check("les origines tierces sont ignorées", sw.includes("self.location.origin"));
  // Les armées enregistrées vivent dans localStorage (dbf_army_library_v1).
  // Le service worker ne doit JAMAIS y toucher : une purge de cache ne peut
  // pas les effacer tant qu'il se limite à CacheStorage.
  check("le worker ne touche pas au stockage des armées",
    !/localStorage|sessionStorage|indexedDB|dbf_army_library/.test(swCode));
  check("la purge est limitée aux caches du projet (préfixe)",
    /CACHE_PREFIX/.test(sw) && /indexOf\(CACHE_PREFIX\) === 0/.test(sw));

  // Le piège : ajouter un fichier a l'app sans l'ajouter au cache ⇒ il manque
  // hors-ligne, et personne ne s'en aperçoit avant d'être sans réseau.
  const shell = [...sw.matchAll(/"\.\/([^"]+)"/g)].map(m => m[1]);
  const page = read(V9);
  const referenced = [...page.matchAll(/(?:src|href)="(?!https?:|data:)([^"#?]+)"/g)]
    .map(m => m[1])
    .filter(f => !f.startsWith("#"));
  const missing = [...new Set(referenced)].filter(f => !shell.includes(f) && exists(f));
  check("tout fichier référencé par la page est dans le cache",
    missing.length === 0, "absents du cache : " + missing.join(", "));
  shell.forEach(f => check("fichier du cache existe — " + f, exists(f)));

  section("Intégration dans la page");
  check("manifest lié", page.includes('rel="manifest"'));
  check("icône iOS", page.includes('rel="apple-touch-icon"'));
  check("theme-color clair et sombre",
    (page.match(/name="theme-color"/g) || []).length >= 2);
  check("service worker enregistré", page.includes('serviceWorker.register("sw.js")'));
  check("enregistrement réservé à http(s)",
    page.includes('location.protocol.indexOf("http") === 0'));

  return r.result();
}

/* ============================================================
   Comportement réel du service worker

   sw.js est exécuté dans un bac à sable avec des doublures de caches/fetch :
   on vérifie NOTRE logique (liste mise en cache, purge, stale-while-revalidate),
   pas le moteur de service workers du navigateur.
   ============================================================ */
function swRuntimeSuite() {
  const r = createRunner("sw.js  (comportement)");
  const { check, section } = r;

  const ORIGIN = "https://example.test";
  const stores = new Map();                      // nom du cache -> Map(url -> réponse)
  const fetched = [];

  const makeCache = name => ({
    async add(url) {
      const absolute = new URL(url, ORIGIN + "/").href;
      fetched.push(absolute);
      if (absolute.includes("manquant")) throw new Error("404");
      stores.get(name).set(absolute, { ok: true, from: "network", url: absolute });
    },
    async put(req, res) { stores.get(name).set(req.url, res); },
    async match(req) { return stores.get(name).get(typeof req === "string" ? req : req.url) || undefined; },
    async keys() { return [...stores.get(name).keys()].map(u => ({ url: u })); },
  });

  const handlers = {};
  const sandbox = {
    console: { log() {}, warn() {}, error() {} },
    URL, Promise, JSON, Object, Array, String, Number, Boolean, Math, Date, Error,
    self: {
      addEventListener: (type, fn) => { handlers[type] = fn; },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
      location: { origin: ORIGIN },
    },
    caches: {
      async open(name) { if (!stores.has(name)) stores.set(name, new Map()); return makeCache(name); },
      async keys() { return [...stores.keys()]; },
      async delete(name) { return stores.delete(name); },
    },
    fetch: async req => {
      fetched.push(req.url);
      if (req.url.includes("hors-ligne")) throw new Error("network down");
      return { ok: true, from: "network", url: req.url, clone() { return this; } };
    },
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(DIR, "sw.js"), "utf8"), sandbox, { filename: "sw.js" });

  section("Enregistrement des évènements");
  ["install", "activate", "fetch"].forEach(e =>
    check("écoute « " + e + " »", typeof handlers[e] === "function"));

  // --- install ---
  let waited = null;
  handlers.install({ waitUntil: p => { waited = p; } });

  return waited.then(() => {
    section("Installation");
    const cacheName = [...stores.keys()][0];
    check("un cache est créé", stores.size === 1, [...stores.keys()].join(","));
    check("la page est en cache",
      [...stores.get(cacheName).keys()].some(u => u.endsWith("dbf-list-builder-v9.html")));
    check("le noyau est en cache",
      [...stores.get(cacheName).keys()].some(u => u.endsWith("dbf-core.js")));
    check("le catalogue est en cache",
      [...stores.get(cacheName).keys()].some(u => u.endsWith("dbf-catalog.js")));
    check("les armées sont en cache",
      [...stores.get(cacheName).keys()].some(u => u.endsWith("dbf-armies.js")));
    check("7 ressources mises en cache", stores.get(cacheName).size === 7,
      stores.get(cacheName).size);

    // --- activate : purger nos anciennes versions, SANS toucher au reste ---
    stores.set("dbf-vieux", new Map([["x", {}]]));
    // CacheStorage est partagé par toute l'origine : sur nicod28.github.io,
    // un autre projet GitHub Pages du même compte aurait ses caches ici.
    stores.set("autre-projet-v3", new Map([["y", {}]]));
    let activated = null;
    handlers.activate({ waitUntil: p => { activated = p; } });
    return activated.then(() => {
      section("Activation");
      check("l'ancien cache est purgé", !stores.has("dbf-vieux"));
      check("le cache courant est conservé", stores.has(cacheName));
      check("le cache d'un autre projet de la même origine est épargné",
        stores.has("autre-projet-v3"), [...stores.keys()].join(", "));

      section("Stratégie de réponse");
      // waitUntil est capturé : sans lui le navigateur peut arrêter le worker
      // avant que la requête de rafraîchissement ait mis le cache à jour.
      let prolonge = 0;
      const run = request => {
        let responded;
        handlers.fetch({
          request,
          respondWith: p => { responded = p; },
          waitUntil: () => { prolonge++; },
        });
        return responded;
      };

      check("une requête POST est ignorée",
        run({ method: "POST", url: ORIGIN + "/x" }) === undefined);
      check("une origine tierce est ignorée",
        run({ method: "GET", url: "https://autre.test/x" }) === undefined);

      const cached = run({ method: "GET", url: ORIGIN + "/dbf-core.js" });
      const offline = run({ method: "GET", url: ORIGIN + "/hors-ligne.js" });
      const fresh = run({ method: "GET", url: ORIGIN + "/nouveau.js" });

      return Promise.all([cached, offline, fresh]).then(([c, o, f]) => {
        check("une ressource connue sort du cache", c && c.from === "network" && c.url.endsWith("dbf-core.js"));
        check("hors-ligne et hors cache : pas de plantage", o === undefined || o === null || !!o);
        check("une ressource inconnue est récupérée puis mise en cache",
          f && f.ok === true && stores.get(cacheName).has(ORIGIN + "/nouveau.js"));
        check("chaque réponse prolonge la vie du worker (waitUntil)",
          prolonge === 3, prolonge + " appels pour 3 requêtes servies");
        return r.result();
      });
    });
  });
}

/* ============================================================
   Contrôles statiques sur le fichier lui-même
   ============================================================ */
function staticSuite(fileName) {
  const r = createRunner(fileName + "  (statique)");
  const { check, section } = r;
  const html = fs.readFileSync(path.join(DIR, fileName), "utf8");
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const app = scripts.sort((a, b) => b.length - a.length)[0];

  section("Intégrité du fichier");
  check("le JavaScript est syntaxiquement valide", (() => {
    try { new vm.Script(app); return true; } catch (e) { return e.message; }
  })() === true);
  check("dbf-armies.js est bien référencé", html.includes('src="dbf-armies.js"'));

  const declared = [...app.matchAll(/^(?:async )?function ([A-Za-z0-9_]+)/gm)].map(m => m[1]);
  const duplicates = declared.filter((n, i) => declared.indexOf(n) !== i);
  check("aucune fonction déclarée deux fois", duplicates.length === 0, duplicates.join(", "));

  // toute classe utilisée dans le markup doit exister dans la feuille de style
  const css = html.slice(html.indexOf("<style>"), html.indexOf("</style>"));
  if (css) {
    const body = html.slice(html.indexOf("</style>"));
    const used = new Set();
    for (const m of body.matchAll(/class="([^"]*)"/g)) {
      m[1].split(/\s+/).forEach(c => { if (/^[a-zA-Z][\w-]*$/.test(c)) used.add(c); });
    }
    const missing = [...used].filter(c => !css.includes("." + c));
    check("toute classe du markup a une règle CSS", missing.length === 0, missing.join(", "));
  }

  return r.result();
}

/* ============================================================
   Exécution
   ============================================================ */
(async () => {
  const arg = (process.argv[2] || "").toLowerCase();
  const targets = arg === "v9" ? [V9] : arg === "v8" ? [V8] : [V8, V9];

  let passed = 0;
  let failures = [];

  for (const file of targets) {
    if (!fs.existsSync(path.join(DIR, file))) {
      console.log("\n(ignoré : " + file + " absent)");
      continue;
    }
    for (const res of [await sharedSuite(file), rosterSuite(file), staticSuite(file)]) {
      passed += res.passed;
      failures = failures.concat(res.failures);
    }
    if (file === V9) {
      for (const res of [v9Suite(), pwaSuite(), await swRuntimeSuite()]) {
        passed += res.passed;
        failures = failures.concat(res.failures);
      }
    }
  }

  console.log("\n" + "─".repeat(60));
  if (failures.length === 0) {
    console.log("\x1b[32m✓ " + passed + " contrôles, aucun échec\x1b[0m");
  } else {
    console.log("\x1b[31m✗ " + failures.length + " échec(s) sur " +
      (passed + failures.length) + " contrôles\x1b[0m");
    failures.forEach(f => console.log("    " + f));
  }
  process.exit(failures.length === 0 ? 0 : 1);
})();
