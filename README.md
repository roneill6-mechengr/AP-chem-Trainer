# AP Chem Trainer — Desktop App

An adaptive AP Chemistry practice program that runs as a native app on Windows 11. Pulls from a pool of MC and multi-part FRQ-style questions across all 9 College Board units, explains wrong answers, serves similar problems until the concept sticks, and tracks mastery per concept over time.

Built on **Electron + React + Vite**. The source is fully editable — everything is plain `.jsx` / `.js` / `.json`, no build obfuscation.

---

## One-time setup (Windows 11)

1. **Install Node.js** (if you don't already have it)
   - Download the LTS installer from <https://nodejs.org/>
   - Run it, accept the defaults. This also installs `npm`.
   - Verify in PowerShell:
     ```powershell
     node --version
     npm --version
     ```

2. **Install this app's dependencies**
   - Open PowerShell
   - `cd` into the project folder (the folder containing this README)
   - Run:
     ```powershell
     npm install
     ```
   - This takes 1–3 minutes the first time. It downloads React, Electron, Vite, and build tooling into a local `node_modules/` folder. You won't need to do this again unless you delete that folder.

---

## Running the app in development

```powershell
npm start
```

This launches two processes at once:
- The Vite dev server (serves React with hot-reload)
- The Electron desktop window (loads the dev server)

**Hot reload is on.** Save any file in `src/` and the app refreshes instantly — no restart needed. This is the mode to use while you're editing questions or tweaking the UI.

To stop it: close the app window, or press `Ctrl+C` in the PowerShell window.

---

## Building a standalone `.exe` installer

When you want a real installable app that doesn't need Node.js to run:

```powershell
npm run build:win
```

This produces `release/AP-Chem-Trainer-Setup-1.0.0.exe`. Double-click it to install the app to your user account. Once installed, it appears in the Start Menu and on the Desktop just like any other Windows program.

Want a portable `.exe` that runs without installing (good for a flash drive)?
```powershell
npm run build:portable
```
Output: `release/AP Chem Trainer 1.0.0.exe` — single file, runs standalone.

> **Note on Windows SmartScreen:** Because the build isn't code-signed (signing requires a $200–$400/yr certificate), Windows may show a "Windows protected your PC" warning the first time. Click **More info → Run anyway**. This is normal for self-built Electron apps.

---

## File layout

```
ap-chem-trainer-app/
├── package.json           ← dependencies + build config
├── vite.config.js         ← React dev server config
├── index.html             ← HTML shell
├── README.md              ← this file
├── electron/
│   └── main.cjs           ← Electron main process (creates the window)
└── src/
    ├── main.jsx           ← React entry point
    ├── App.jsx            ← **the whole trainer — edit this to add questions**
    └── index.css          ← base page styles
```

**Everything you'll want to edit is in `src/App.jsx`.**

---

## Editing — adding questions, concepts, or units

Open `src/App.jsx` in VS Code, Notepad++, or any text editor. The file is organized top-to-bottom:

### Adding a multiple-choice question

Find the `QUESTIONS` array (around line 70). Add a new object:

```jsx
{
  id: "u3_imf_type_4",             // must be unique; prefix with unitN_conceptShort is a good convention
  conceptId: "u3_imf_type",        // MUST match a key in the CONCEPTS object above
  type: "mcq",                     // "mcq" for multiple choice, "numeric" for number-entry, "frq" for multi-part
  difficulty: 2,                   // 1 (easy) | 2 (medium) | 3 (hard) — affects mastery points
  stem: "Which substance is expected to have the highest boiling point?",
  choices: [
    "CH4 (methane)",
    "NH3 (ammonia)",
    "H2S (hydrogen sulfide)",
    "Cl2 (chlorine)",
  ],
  correctIndex: 1,                 // 0-based: here "NH3" is the correct answer
  explanation: "NH3 has N–H bonds enabling hydrogen bonding, the strongest IMF present among these options. H2S only has dipole-dipole (S is not electronegative enough for H-bonding). CH4 and Cl2 have only LDFs.",
},
```

### Adding a numeric question

```jsx
{
  id: "u6_calorimetry_3",
  conceptId: "u6_calorimetry",
  type: "numeric",
  difficulty: 2,
  stem: "A 50.0 g sample of metal at 95.0 °C is placed in 100.0 g of water at 22.0 °C. Final temperature is 25.5 °C. Calculate the specific heat of the metal in J/(g·°C). Water c = 4.184.",
  answer: 0.434,
  tolerance: 0.02,                 // accepts answers within ±0.02 of the target
  unitLabel: "J/(g·°C)",
  explanation: "q_water = m·c·ΔT = 100.0 × 4.184 × 3.5 = 1464.4 J. This equals -q_metal, so 1464.4 = 50.0 × c × 69.5 → c ≈ 0.421 J/(g·°C). Sign convention: heat lost by metal = heat gained by water.",
},
```

### Adding a new concept

Find the `CONCEPTS` object (around line 20). Add:

```jsx
u10_my_new_concept: { unit: 1, name: "Display Name", short: "ShortName" },
```

The mastery tracker will automatically pick it up on next load — you don't need to reset progress.

### Adding an FRQ (multi-part)

FRQs are graded strictly (all parts must be correct on first try to count as a true first-try win). Look at `frq1`, `frq2`, `frq3` in the `QUESTIONS` array for the structure — each part is its own little question with `stem`, `type`, `answer`/`correctIndex`, and `explanation`.

### Tuning mastery thresholds

The scoring logic lives in `masteryPointsFor` and `masteryLevel` (around line 553). Change the point values or tier cutoffs (Weak <30, Developing <60, Proficient <85, Mastered 85+) to whatever works for you.

---

## Where is my progress saved?

Electron's localStorage, which on Windows lives in:
```
%APPDATA%\AP Chem Trainer\Local Storage\
```

To completely wipe progress outside the app, delete that folder while the app is closed. Or just use the **Reset All Progress** button at the bottom of the Mastery view inside the app.

---

## Troubleshooting

**`npm install` fails with permission errors**
Run PowerShell as Administrator, or install Node.js for your user account only (not system-wide).

**`npm start` says "port 5173 already in use"**
Another Vite app is running somewhere. Change the port in `vite.config.js` (and update the URL in `electron/main.cjs` to match).

**The built `.exe` won't launch / shows a black screen**
Delete the `dist/` and `release/` folders, then run `npm run build:win` again. This usually resolves stale-build issues.

**SmartScreen blocks the installer**
Expected for unsigned builds. Click "More info" then "Run anyway."

---

## Version

1.0.0 — Initial desktop release. 35 concepts, 75 questions across all 9 AP Chem units, including 3 multi-part FRQs.
