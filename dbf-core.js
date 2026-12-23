// dbf-core.js — Noyau du DBF Army Builder : regles, calculs et stockage.
//
// Zero reference au DOM. Les fichiers HTML ne gardent que leur rendu, ce qui
// permet d en ajouter un troisieme (mobile) sans recopier la logique.
//
// Script classique, pas un module : les declarations ci-dessous deviennent des
// globales, exactement comme dbf-armies.js. Les constantes utilisent "var" et
// non "const" — un "const" de premier niveau n est pas visible depuis un autre
// fichier script, ce qui casserait la page et le harnais de test.
//
// Ordre de chargement : dbf-catalog.js -> dbf-core.js -> dbf-armies.js -> page.

/* ============================================================
   Utilitaires
   ============================================================ */
function uid() {
  return "id_" + Math.random().toString(36).slice(2, 9);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatMod(val) {
  const n = Number(val) || 0;
  return n > 0 ? `+${n}` : `${n}`;
}

// Identifiant d'armee a partir d'un nom : "High Elves" -> "high_elves"
function slugifyArmyId(name) {
  return String(name || "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "") || "custom_army";
}

/* ============================================================
   Normalisation des donnees
   ============================================================ */

// Copie profonde des troupes en retirant les marqueurs temporaires isCustom,
// pour que l'armee exportee se comporte comme une armee officielle (lignes verrouillees).
function stripCustomFlags(list) {
  return JSON.parse(JSON.stringify(Array.isArray(list) ? list : [])).map(t => {
    delete t.isCustom;
    if (Array.isArray(t.subs)) t.subs.forEach(s => delete s.isCustom);
    return t;
  });
}

// Une troupe sans tableau "subs" (fichier edite a la main) ferait planter
// tous les calculs sur t.subs.reduce(...). Point de normalisation unique.
function normaliseTroops(list) {
  return (Array.isArray(list) ? list : []).map(t => {
    if (!Array.isArray(t.subs)) t.subs = [];
    return t;
  });
}

/* ============================================================
   Recherche dans les catalogues
   ============================================================ */

// Une version anterieure accolait le cout au libelle pour contourner le rendu
// sur deux lignes de <datalist>. Conserve pour rester tolerant aux valeurs
// saisies ou collees dans cet ancien format.
var HINT_SEP = "   ·   ";

function stripHint(raw) {
  const str = String(raw);
  const i = str.lastIndexOf(HINT_SEP);
  return i > 0 ? str.slice(0, i) : str;
}

function troopCatalog() { return window.DBF_TROOP_CATALOG || []; }
function traitCatalog() { return window.DBF_TRAIT_CATALOG || []; }

// Certains libelles existent a la fois en version standard et mythique :
// on cherche d'abord dans la moitie correspondant a la troupe.
// Sans correspondance, la saisie libre est conservee telle quelle.
function findTroopEntry(raw, isMythic) {
  const catalog = troopCatalog();
  for (const v of [raw, stripHint(raw)]) {
    const e =
      catalog.find(i => i.label === v && Boolean(i.mythic) === Boolean(isMythic)) ||
      catalog.find(i => i.label === v);
    if (e) return { entry: e, label: v };
  }
  return { entry: null, label: raw };
}

function findTraitEntry(raw) {
  const catalog = traitCatalog();
  for (const v of [raw, stripHint(raw)]) {
    const e = catalog.find(i => i.label === v);
    if (e) return { entry: e, label: v };
  }
  return { entry: null, label: raw };
}

// Entrees proposees par le selecteur : pour une troupe, uniquement la moitie
// du catalogue correspondante ; pour une option, tous les traits.
function catalogItems(kind, isMythic) {
  if (kind === "trait") {
    return traitCatalog().map(i => ({ label: i.label, hint: formatMod(i.mod) + " pts" }));
  }
  return troopCatalog()
    .filter(i => Boolean(i.mythic) === Boolean(isMythic))
    .map(i => ({ label: i.label, hint: i.cost + " pts" }));
}

// Requete vide => liste complete (c'est le comportement que <datalist> ne savait
// pas offrir). Sinon tous les mots doivent apparaitre, dans n'importe quel ordre.
function filterCatalogItems(items, query) {
  const q = String(query == null ? "" : query).trim().toLowerCase();
  if (!q) return items;
  const terms = q.split(/\s+/);
  return items.filter(i => {
    const label = i.label.toLowerCase();
    return terms.every(t => label.includes(t));
  });
}

/* ============================================================
   Calcul des points

   Seule definition du calcul : les vues s'en servent pour les cartes,
   le tableau de bord, le roster et l'export CSV.
   ============================================================ */
function subPoints(sub) {
  return (Number(sub.qty) || 0) * (Number(sub.mod) || 0);
}

function subsPoints(subs) {
  return (Array.isArray(subs) ? subs : []).reduce((acc, s) => acc + subPoints(s), 0);
}

function troopPoints(troop) {
  return (Number(troop.qty) || 0) * (Number(troop.cost) || 0) + subsPoints(troop.subs);
}

function armyTotals(troops) {
  const list = Array.isArray(troops) ? troops : [];
  let standard = 0;
  let mythic = 0;
  let stands = 0;
  list.forEach(t => {
    const pts = troopPoints(t);
    if (t.mythic) mythic += pts; else standard += pts;
    stands += Number(t.qty) || 0;
  });
  return { standard, mythic, total: standard + mythic, stands };
}

// Anomalies, en donnees brutes : c'est la vue qui decide de la mise en forme.
// kind vaut "min", "max" ou "budget".
function armyIssues(troops, limit) {
  const issues = [];
  const cap = Math.max(0, Number(limit) || 0);
  const total = armyTotals(troops).total;
  if (total > cap) {
    issues.push({ kind: "budget", over: total - cap });
  }
  (Array.isArray(troops) ? troops : []).forEach(t => {
    const qty = Number(t.qty) || 0;
    if (qty < t.min) issues.push({ kind: "min", name: t.name, qty, min: t.min, max: t.max });
    else if (qty > t.max) issues.push({ kind: "max", name: t.name, qty, min: t.min, max: t.max });
  });
  return issues;
}

// Roster en texte brut : alimente l'apercu, le presse-papier et l'export .TXT.
// meta = { name, size, era, aggression, terrain, limit, notes }
function rosterText(meta, troops) {
  const m = meta || {};
  const limit = Math.max(0, Number(m.limit) || 0);
  const list = Array.isArray(troops) ? troops : [];
  const RULE = "__________________________________________________________________________";

  const lines = [];
  lines.push(`ARMY: ${m.name || "DBF Army"}`);
  if (m.size) lines.push(`${m.size}`);
  if (m.era) lines.push(`${m.era}`);
  lines.push(`Aggression: ${Math.max(0, Number(m.aggression) || 0)} | Terrain: ${m.terrain || ""}`);
  lines.push(RULE);

  list.forEach(t => {
    const qty = Number(t.qty) || 0;
    const cost = Number(t.cost) || 0;
    const subMod = subsPoints(t.subs);
    if (qty > 0 || subMod !== 0) {
      const tag = t.mythic ? "[Mythic] " : "";
      lines.push(`${qty}x ${tag}${t.name} (${t.type}) @ ${cost} pts = ${qty * cost + subMod} pts`);
      (t.subs || []).forEach(s => {
        if ((Number(s.qty) || 0) !== 0) {
          lines.push(`   • ${s.qty}x ${s.name} [${s.type}] (${formatMod(s.mod)} pts)`);
        }
      });
    }
  });

  const totals = armyTotals(list);
  const remaining = limit - totals.total;

  lines.push(RULE);
  lines.push(`Standard Troops: ${totals.standard} pts | Magical & Mythic: ${totals.mythic} pts`);
  lines.push(`TOTAL: ${totals.total} / ${limit} pts (${remaining >= 0
    ? remaining + " pts remaining"
    : Math.abs(remaining) + " pts OVER limit"}) | Total Stands: ${totals.stands}`);

  const notes = String(m.notes || "").trim();
  if (notes) {
    lines.push(RULE);
    lines.push("NOTES:");
    lines.push(notes);
  }

  return lines.join("\n");
}

/* ============================================================
   Bibliotheque et stockage
   ============================================================ */

// Armees officielles + armees custom du navigateur. Un localStorage indisponible
// (navigation privee, file:// restreint) ne doit jamais empecher le demarrage.
function loadArmyLibrary(builtins, storageKey) {
  const library = JSON.parse(JSON.stringify(builtins || {}));
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(parsed).forEach(k => { library[k] = parsed[k]; });
    }
  } catch (e) {
    console.warn("LocalStorage unavailable:", e);
  }
  return library;
}

// Seules les armees custom sont persistees : les officielles viennent du fichier.
function persistCustomLibrary(library, storageKey) {
  try {
    const customOnly = {};
    Object.keys(library || {}).forEach(k => {
      if (!library[k].builtin) customOnly[k] = library[k];
    });
    window.localStorage.setItem(storageKey, JSON.stringify(customOnly));
  } catch (e) {
    console.warn("Unable to save to localStorage:", e);
  }
}

/* ============================================================
   Capacites de la plateforme

   Certaines actions n'existent pas sur mobile : les vues s'en servent pour
   masquer ce qu'elles ne peuvent pas tenir, plutot que de proposer un bouton
   qui ne fera rien.
   ============================================================ */
function canWriteLibraryFile() {
  return typeof window !== "undefined" && typeof window.showSaveFilePicker === "function";
}

function isTouchPrimary() {
  return typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;
}
