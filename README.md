# DBF Army List Builder

Army list builder for **De Bellis Fantasiae**, with live points calculation.
Official rules: [debellisfantasiae.com](https://www.debellisfantasiae.com/)

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no server required.

---

## Running it

Open **`dbf-list-builder-v9.html`** in a browser. That's it.

Keep these files together in the same folder:

| File | |
|---|---|
| `dbf-list-builder-v9.html` | the application |
| `dbf-catalog.js` | official troop types and traits, with their point costs |
| `dbf-core.js` | rules: points, validation, roster text, storage |
| `dbf-armies.js` | the army lists |

`dbf-list-builder-v8.html` is the previous interface, kept as a fallback. It runs on the same core.

---

## Building an army

1. **+ New** creates an empty army.
2. **+ Standard Troop** or **+ Magical / Mythic Troop** adds a line at the end of the list.
3. Click the **Troop Type** field: the whole catalog opens, with each entry's cost. Type to filter — several words work in any order, `fast skirm` finds *Skirmishers Sk (Fast)*. Anything not in the catalog is kept as free text and leaves the cost untouched.
4. Set **Min–Max**, then the **quantity**. Everything recalculates as you go.
5. **+ Add option / modifier** adds a trait to a unit. Remember to set its quantity to match the number of stands concerned.

A quantity outside its Min–Max is flagged, and so is going over the points limit — without blocking you.

### Duplicating an army

Change the name, then press **Save**. The original stays in the list and a copy appears marked *Saved*. Saving a copy again updates it rather than making a third entry.

---

## Saving

**Save** stores the army in your browser. It survives a reload; it does not travel between devices.

**Save to dbf-armies.js** rewrites the army file itself, so the list becomes a permanent entry.

- *Chrome / Edge* — pick your existing `dbf-armies.js` and confirm the replacement.
- *Firefox / Safari* — the file is downloaded; move it into the folder, replacing the old one.
- The button is hidden on phones and tablets: there is no file to rewrite there.

> **Back up `dbf-armies.js` before using this button.** It rewrites the whole file.

**Export JSON / Import JSON** move your lists between browsers or devices.
**Copy as JS** copies a ready-to-paste block for `dbf-armies.js`.

---

## Exporting a roster

The **Live Army Roster** panel updates in real time. **Copy Roster** puts it on the clipboard, **.TXT** and **.CSV** download it.

---

## Editing `dbf-armies.js` by hand

Any text editor works (Notepad++, VS Code…). Each army is a JSON block:

- `note` — the banner shown above the army
- `freeNotes` — the *Custom Army Notes* box
- `limit`, `aggression`, `terrain` — the header fields
- `troops` — the units, each with `min`, `max`, `cost`, `qty` and its `subs` options

Keep a `"subs": []` on every unit, even an empty one.

---

## Tests

```
node tests.js        # both interfaces
node tests.js v9     # v9 only
```

No dependencies: a minimal DOM is simulated and the real application code runs inside it. Exit code is non-zero on failure.

---

## Credits

Eric Delemer — v1.0, 12/2026.
