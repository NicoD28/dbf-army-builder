// mobile-audit.js — Audit de l'interface mobile via le protocole DevTools.
//
// Emule de vrais appareils : dimensions, densite de pixels, evenements
// tactiles, pointer:coarse et hover:none. Verifie l'absence de debordement
// horizontal, la taille des cibles tactiles, les polices sous 16px (qui
// declenchent le zoom iOS sans retour possible), et que l'application demarre.
//
// PREREQUIS : Chrome lance avec un port de debogage ET UN PROFIL VIERGE.
// Sans profil vierge, le service worker sert sa copie en cache et l'audit
// testerait l'ancienne version. Sous PowerShell :
//
//   & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new `
//       --disable-gpu --remote-debugging-port=9222 `
//       --user-data-dir="$env:TEMP\chrome-audit-neuf" about:blank
//
// Puis :
//   node mobile-audit.js                                           # site publie
//   node mobile-audit.js http://localhost:8080/dbf-list-builder-v9.html
//
// Code de sortie 0 si tout passe. Captures pleine page dans ./shots-mobile/.


const fs = require("fs");
const path = require("path");

const URL_CIBLE = process.argv[2] ||
  "https://nicod28.github.io/dbf-army-builder/dbf-list-builder-v9.html";
const PORT = 9222;
const SHOTS = path.join(__dirname, "shots-mobile");

const DEVICES = [
  { name: "Galaxy S8+",    w: 360, h: 740,  dpr: 4     },  // l'un des plus etroits encore courants
  { name: "iPhone SE",     w: 375, h: 667,  dpr: 2     },
  { name: "iPhone 14 Pro", w: 393, h: 852,  dpr: 3     },
  { name: "Pixel 7",       w: 412, h: 915,  dpr: 2.625 },
  { name: "iPad mini",     w: 768, h: 1024, dpr: 2     },
];

const UA_MOBILE = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";

/* ------------------------------------------------------------------ */
/* Client CDP minimal                                                  */
/* ------------------------------------------------------------------ */
class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    ws.addEventListener("message", ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      } else if (msg.method) {
        (this.listeners.get(msg.method) || []).forEach(fn => fn(msg.params));
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  once(method) {
    return new Promise(resolve => {
      const fn = p => {
        const arr = this.listeners.get(method).filter(f => f !== fn);
        this.listeners.set(method, arr);
        resolve(p);
      };
      if (!this.listeners.has(method)) this.listeners.set(method, []);
      this.listeners.get(method).push(fn);
    });
  }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ------------------------------------------------------------------ */
/* Script d'audit execute DANS la page                                 */
/* ------------------------------------------------------------------ */
const AUDIT = `(() => {
  const vw = document.documentElement.clientWidth;
  const sw = document.documentElement.scrollWidth;

  const nom = el => el.tagName.toLowerCase() +
    (el.id ? "#" + el.id : "") +
    (typeof el.className === "string" && el.className.trim()
      ? "." + el.className.trim().split(/\\s+/).slice(0, 2).join(".") : "");

  // 1. debordement horizontal
  const deborde = [...document.querySelectorAll("body *")]
    .filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 1 || r.left < -1);
    })
    .map(el => ({ sel: nom(el), right: Math.round(el.getBoundingClientRect().right) }))
    .slice(0, 8);

  // 2. cibles tactiles : on tient compte de la zone etendue via ::after
  const interactifs = [...document.querySelectorAll("button, a[href], input, select, textarea, [onclick]")]
    .filter(el => el.offsetParent !== null || el.getClientRects().length);
  const petites = [];
  interactifs.forEach(el => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const ap = getComputedStyle(el, "::after");
    const aw = parseFloat(ap.width) || 0;
    const ah = parseFloat(ap.height) || 0;
    const w = Math.max(r.width, ap.content !== "none" ? aw : 0);
    const h = Math.max(r.height, ap.content !== "none" ? ah : 0);
    // Un lien pose dans une phrase est exempte du minimum de 44px : sa taille
    // est contrainte par l'interlignage du texte (WCAG 2.5.8, exception inline).
    // On lui applique le plancher absolu de 24px au lieu de 40.
    const enLigne = el.tagName === "A" &&
      el.parentElement && /^(P|SPAN|LI|TD)$/.test(el.parentElement.tagName);
    const seuil = enLigne ? 24 : 40;
    if (w < seuil || h < seuil) {
      petites.push({ sel: nom(el), w: Math.round(w), h: Math.round(h), seuil });
    }
  });

  // 3. champs sous 16px : iOS zoome au focus et ne revient jamais.
  //    Les champs en lecture seule sont exclus : on n'y saisit rien, ils
  //    n'ouvrent pas le clavier, et l'apercu du roster a besoin d'une petite
  //    police pour que ses lignes ne se brisent pas. Ils sont tout de meme
  //    listes a part, pour rester visibles.
  const champs = [...document.querySelectorAll("input, select, textarea")];
  const mesurer = el => ({ sel: nom(el), fs: parseFloat(getComputedStyle(el).fontSize) });
  const zoomants = champs.filter(el => !el.readOnly).map(mesurer).filter(x => x.fs < 16);
  const exceptions = champs.filter(el => el.readOnly).map(mesurer).filter(x => x.fs < 16);

  // 4. etat des media queries
  const mq = {
    coarse: matchMedia("(pointer: coarse)").matches,
    noHover: matchMedia("(hover: none)").matches,
    sombre: matchMedia("(prefers-color-scheme: dark)").matches,
  };

  // 5. l'application a-t-elle demarre ?
  const app = {
    total: (document.getElementById("totalPointsDisplay") || {}).textContent,
    stands: (document.getElementById("totalStandsDisplay") || {}).textContent,
    cartes: document.querySelectorAll(".troop-card").length,
    roster: ((document.getElementById("rosterOutput") || {}).value || "").startsWith("ARMY:"),
    boutonFichier: (() => {
      const b = document.getElementById("saveToFileBtn");
      return b ? (getComputedStyle(b).display === "none" ? "masque" : "visible") : "absent";
    })(),
  };

  // 6. la croix de suppression doit etre ancree en haut a droite de sa tuile,
  //    pas reléguée seule sur une rangee en bas
  let croix = null;
  const carte = document.querySelector(".troop-card");
  if (carte) {
    const c = carte.getBoundingClientRect();
    const d = carte.querySelector(".row .del");
    if (d) {
      const r = d.getBoundingClientRect();
      const nom = carte.querySelector(".row .c-name input");
      croix = {
        duHaut: Math.round(r.top - c.top),
        duDroit: Math.round(c.right - r.right),
        chevauche: nom ? nom.getBoundingClientRect().right > r.left : false,
      };
    }
  }

  // 7. en pile, chaque valeur doit etre calee sous son etiquette : l'etiquette
  //    est un ::before en absolute left:0, la valeur doit partir du meme bord
  const desalignees = [];
  if (carte) {
    [carte.querySelector(".row"), carte.querySelector(".sub-row")].forEach(bloc => {
      if (!bloc) return;
      bloc.querySelectorAll("[data-label]").forEach(cell => {
        const gauche = cell.getBoundingClientRect().left;
        const val = cell.querySelector(".badge, .mini, .qty, input") || cell;
        const ecart = Math.round(val.getBoundingClientRect().left - gauche);
        if (Math.abs(ecart) > 2) {
          desalignees.push(cell.getAttribute("data-label") + " (" + ecart + "px)");
        }
      });
    });
  }

  // 8. le picto du bouton de theme : un SVG est un element flex et se laisse
  //    comprimer si le bouton manque de place (deja arrive : 10px de large
  //    pour 23 de haut, a cause d'un padding herite de .btn)
  let icone = null;
  const btnTheme = document.getElementById("themeBtn");
  if (btnTheme) {
    const b = btnTheme.getBoundingClientRect();
    const svg = btnTheme.querySelector("svg");
    if (svg) {
      const s = svg.getBoundingClientRect();
      icone = {
        bouton: Math.round(b.width) + "x" + Math.round(b.height),
        picto: Math.round(s.width) + "x" + Math.round(s.height),
        carre: Math.abs(s.width - s.height) <= 1,
        ratio: Math.round(s.width / b.width * 100),
      };
    }
  }

  // 9. hauteur totale : combien de defilement pour l'armee ouverte
  const hauteur = document.documentElement.scrollHeight;

  return JSON.stringify({ vw, sw, deborde, petites: petites.slice(0, 10),
    nbPetites: petites.length, nbInteractifs: interactifs.length,
    zoomants, exceptions, mq, app, croix, desalignees, icone, hauteur });
})()`;

/* ------------------------------------------------------------------ */
(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });

  const liste = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page = liste.find(t => t.type === "page");
  if (!page) throw new Error("aucune cible 'page' dans Chrome");

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res);
    ws.addEventListener("error", rej);
  });
  const cdp = new CDP(ws);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  const resultats = [];

  for (const d of DEVICES) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: d.w, height: d.h, deviceScaleFactor: d.dpr, mobile: true,
      screenOrientation: { type: "portraitPrimary", angle: 0 },
    });
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await cdp.send("Emulation.setUserAgentOverride", { userAgent: UA_MOBILE });

    const charge = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url: URL_CIBLE });
    await charge;
    await sleep(900);                       // laisser le rendu se stabiliser

    const { result } = await cdp.send("Runtime.evaluate", {
      expression: AUDIT, returnByValue: true, awaitPromise: false,
    });
    const audit = JSON.parse(result.value);
    audit.appareil = `${d.name} (${d.w}x${d.h} @${d.dpr}x)`;

    // L'en-tete collant une fois la page defilee : le bloc titre doit etre
    // parti, les compteurs et la jauge rester visibles. Avant ce reglage il
    // occupait 34% d'un ecran d'iPhone SE, en permanence.
    await cdp.send("Runtime.evaluate", { expression: "window.scrollTo(0, 1500)" });
    await sleep(400);
    const colle = await cdp.send("Runtime.evaluate", {
      returnByValue: true,
      expression: `JSON.stringify((() => {
        const bar = document.querySelector(".topbar").getBoundingClientRect();
        const sc = document.querySelector(".scoreboard").getBoundingClientRect();
        const rail = document.querySelector(".budget-rail").getBoundingClientRect();
        const occupe = Math.max(0, Math.round(bar.bottom));
        return {
          occupe,
          pct: Math.round(occupe / innerHeight * 100),
          compteurs: sc.top >= -1 && sc.bottom <= innerHeight + 1,
          jauge: rail.top >= -1 && rail.bottom <= innerHeight + 1,
        };
      })())`,
    });
    audit.entete = JSON.parse(colle.result.value);
    resultats.push(audit);

    const shot = await cdp.send("Page.captureScreenshot", {
      format: "png", captureBeyondViewport: true,
    });
    const nomFichier = d.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".png";
    fs.writeFileSync(path.join(SHOTS, nomFichier), Buffer.from(shot.data, "base64"));
  }

  ws.close();
  fs.writeFileSync(path.join(SHOTS, "rapport.json"), JSON.stringify(resultats, null, 2));

  /* ---------------- restitution ---------------- */
  let echecs = 0;
  for (const r of resultats) {
    console.log("\n\x1b[1m" + r.appareil + "\x1b[0m");
    const ok = (label, cond, detail) => {
      if (cond) console.log("   \x1b[32mok\x1b[0m   " + label);
      else { echecs++; console.log("   \x1b[31mNON\x1b[0m  " + label + (detail ? "  -> " + detail : "")); }
    };
    ok("emulation tactile active (pointer: coarse)", r.mq.coarse);
    ok("pas de survol simule (hover: none)", r.mq.noHover);
    ok("aucun debordement horizontal",
      r.sw <= r.vw + 1 && r.deborde.length === 0,
      r.sw > r.vw ? `scrollWidth ${r.sw} > ${r.vw}` : r.deborde.map(d => d.sel).join(", "));
    ok("aucun champ de SAISIE sous 16px (pas de zoom iOS)",
      r.zoomants.length === 0,
      r.zoomants.map(z => z.sel + "=" + z.fs + "px").join(", "));
    if (r.exceptions.length) {
      console.log("        exception assumee (lecture seule, pas de clavier) : " +
        r.exceptions.map(z => z.sel + "=" + z.fs + "px").join(", "));
    }
    ok(`toutes les cibles tactiles >= 40px (${r.nbInteractifs} elements)`,
      r.nbPetites === 0,
      r.nbPetites + " trop petites : " + r.petites.map(p => `${p.sel} ${p.w}x${p.h} (min ${p.seuil})`).join(", "));
    ok("l'application a demarre",
      r.app.roster === true && Number(r.app.cartes) > 0 && Number(r.app.total) > 0,
      `roster="${r.app.roster}" cartes=${r.app.cartes} total=${r.app.total}`);
    ok(`en-tete collant <= 15% de l'ecran apres defilement (${r.entete.pct}%)`,
      r.entete.pct <= 15, r.entete.occupe + "px");
    ok("compteurs et jauge restent visibles",
      r.entete.compteurs && r.entete.jauge,
      `compteurs=${r.entete.compteurs} jauge=${r.entete.jauge}`);
    ok("picto du bouton de theme lisible et non comprime",
      r.icone && r.icone.carre && r.icone.ratio >= 45 && r.icone.ratio <= 65,
      r.icone ? `bouton ${r.icone.bouton}, picto ${r.icone.picto} (${r.icone.ratio}%)`
              : "picto introuvable");
    ok("chaque valeur est calee sous son etiquette",
      r.desalignees.length === 0, r.desalignees.join(", "));
    ok("croix de suppression en haut a droite de la tuile",
      r.croix && r.croix.duHaut < 24 && r.croix.duDroit < 24 && !r.croix.chevauche,
      r.croix ? `${r.croix.duHaut}px du haut, ${r.croix.duDroit}px du droit` +
        (r.croix.chevauche ? ", chevauche le nom" : "") : "croix introuvable");
    console.log("        total " + r.app.total + " pts, " + r.app.stands +
      " stands, " + r.app.cartes + " cartes | bouton fichier : " + r.app.boutonFichier +
      " | hauteur de page " + r.hauteur + "px");
  }
  console.log("\n" + "-".repeat(62));
  console.log(echecs === 0
    ? "\x1b[32mAucun probleme detecte sur les " + resultats.length + " appareils\x1b[0m"
    : "\x1b[31m" + echecs + " probleme(s) detecte(s)\x1b[0m");
  process.exit(echecs === 0 ? 0 : 1);
})().catch(e => { console.error("ERREUR :", e.message); process.exit(2); });
