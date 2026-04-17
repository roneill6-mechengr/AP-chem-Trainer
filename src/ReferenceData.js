// src/ReferenceData.js
// Source: College Board 2026 AP Chemistry Equations and Constants + Periodic Table of the Elements.
// Masses match the official reference sheet exactly. Blank masses (e.g. Tc, Pm, Po, At, Rn,
// Fr, Ra, and most elements beyond 92) indicate no atomic mass is listed on the CB sheet —
// these are typically radioactive elements without a stable long-lived isotope.

// category keys map to colors in Reference.jsx
export const ELEMENTS = [
  // Period 1
  { n: 1,   sym: "H",  name: "Hydrogen",      mass: "1.008",  row: 1, col: 1,  category: "nonmetal" },
  { n: 2,   sym: "He", name: "Helium",        mass: "4.00",   row: 1, col: 18, category: "noble" },

  // Period 2
  { n: 3,   sym: "Li", name: "Lithium",       mass: "6.94",   row: 2, col: 1,  category: "alkali" },
  { n: 4,   sym: "Be", name: "Beryllium",     mass: "9.01",   row: 2, col: 2,  category: "alkaline" },
  { n: 5,   sym: "B",  name: "Boron",         mass: "10.81",  row: 2, col: 13, category: "metalloid" },
  { n: 6,   sym: "C",  name: "Carbon",        mass: "12.01",  row: 2, col: 14, category: "nonmetal" },
  { n: 7,   sym: "N",  name: "Nitrogen",      mass: "14.01",  row: 2, col: 15, category: "nonmetal" },
  { n: 8,   sym: "O",  name: "Oxygen",        mass: "16.00",  row: 2, col: 16, category: "nonmetal" },
  { n: 9,   sym: "F",  name: "Fluorine",      mass: "19.00",  row: 2, col: 17, category: "halogen" },
  { n: 10,  sym: "Ne", name: "Neon",          mass: "20.18",  row: 2, col: 18, category: "noble" },

  // Period 3
  { n: 11,  sym: "Na", name: "Sodium",        mass: "22.99",  row: 3, col: 1,  category: "alkali" },
  { n: 12,  sym: "Mg", name: "Magnesium",     mass: "24.30",  row: 3, col: 2,  category: "alkaline" },
  { n: 13,  sym: "Al", name: "Aluminum",      mass: "26.98",  row: 3, col: 13, category: "post" },
  { n: 14,  sym: "Si", name: "Silicon",       mass: "28.09",  row: 3, col: 14, category: "metalloid" },
  { n: 15,  sym: "P",  name: "Phosphorus",    mass: "30.97",  row: 3, col: 15, category: "nonmetal" },
  { n: 16,  sym: "S",  name: "Sulfur",        mass: "32.06",  row: 3, col: 16, category: "nonmetal" },
  { n: 17,  sym: "Cl", name: "Chlorine",      mass: "35.45",  row: 3, col: 17, category: "halogen" },
  { n: 18,  sym: "Ar", name: "Argon",         mass: "39.95",  row: 3, col: 18, category: "noble" },

  // Period 4
  { n: 19,  sym: "K",  name: "Potassium",     mass: "39.10",  row: 4, col: 1,  category: "alkali" },
  { n: 20,  sym: "Ca", name: "Calcium",       mass: "40.08",  row: 4, col: 2,  category: "alkaline" },
  { n: 21,  sym: "Sc", name: "Scandium",      mass: "44.96",  row: 4, col: 3,  category: "transition" },
  { n: 22,  sym: "Ti", name: "Titanium",      mass: "47.87",  row: 4, col: 4,  category: "transition" },
  { n: 23,  sym: "V",  name: "Vanadium",      mass: "50.94",  row: 4, col: 5,  category: "transition" },
  { n: 24,  sym: "Cr", name: "Chromium",      mass: "52.00",  row: 4, col: 6,  category: "transition" },
  { n: 25,  sym: "Mn", name: "Manganese",     mass: "54.94",  row: 4, col: 7,  category: "transition" },
  { n: 26,  sym: "Fe", name: "Iron",          mass: "55.85",  row: 4, col: 8,  category: "transition" },
  { n: 27,  sym: "Co", name: "Cobalt",        mass: "58.93",  row: 4, col: 9,  category: "transition" },
  { n: 28,  sym: "Ni", name: "Nickel",        mass: "58.69",  row: 4, col: 10, category: "transition" },
  { n: 29,  sym: "Cu", name: "Copper",        mass: "63.55",  row: 4, col: 11, category: "transition" },
  { n: 30,  sym: "Zn", name: "Zinc",          mass: "65.38",  row: 4, col: 12, category: "transition" },
  { n: 31,  sym: "Ga", name: "Gallium",       mass: "69.72",  row: 4, col: 13, category: "post" },
  { n: 32,  sym: "Ge", name: "Germanium",     mass: "72.63",  row: 4, col: 14, category: "metalloid" },
  { n: 33,  sym: "As", name: "Arsenic",       mass: "74.92",  row: 4, col: 15, category: "metalloid" },
  { n: 34,  sym: "Se", name: "Selenium",      mass: "78.97",  row: 4, col: 16, category: "nonmetal" },
  { n: 35,  sym: "Br", name: "Bromine",       mass: "79.90",  row: 4, col: 17, category: "halogen" },
  { n: 36,  sym: "Kr", name: "Krypton",       mass: "83.80",  row: 4, col: 18, category: "noble" },

  // Period 5
  { n: 37,  sym: "Rb", name: "Rubidium",      mass: "85.47",  row: 5, col: 1,  category: "alkali" },
  { n: 38,  sym: "Sr", name: "Strontium",     mass: "87.62",  row: 5, col: 2,  category: "alkaline" },
  { n: 39,  sym: "Y",  name: "Yttrium",       mass: "88.91",  row: 5, col: 3,  category: "transition" },
  { n: 40,  sym: "Zr", name: "Zirconium",     mass: "91.22",  row: 5, col: 4,  category: "transition" },
  { n: 41,  sym: "Nb", name: "Niobium",       mass: "92.91",  row: 5, col: 5,  category: "transition" },
  { n: 42,  sym: "Mo", name: "Molybdenum",    mass: "95.95",  row: 5, col: 6,  category: "transition" },
  { n: 43,  sym: "Tc", name: "Technetium",    mass: "",       row: 5, col: 7,  category: "transition" },
  { n: 44,  sym: "Ru", name: "Ruthenium",     mass: "101.07", row: 5, col: 8,  category: "transition" },
  { n: 45,  sym: "Rh", name: "Rhodium",       mass: "102.91", row: 5, col: 9,  category: "transition" },
  { n: 46,  sym: "Pd", name: "Palladium",     mass: "106.42", row: 5, col: 10, category: "transition" },
  { n: 47,  sym: "Ag", name: "Silver",        mass: "107.87", row: 5, col: 11, category: "transition" },
  { n: 48,  sym: "Cd", name: "Cadmium",       mass: "112.41", row: 5, col: 12, category: "transition" },
  { n: 49,  sym: "In", name: "Indium",        mass: "114.82", row: 5, col: 13, category: "post" },
  { n: 50,  sym: "Sn", name: "Tin",           mass: "118.71", row: 5, col: 14, category: "post" },
  { n: 51,  sym: "Sb", name: "Antimony",      mass: "121.76", row: 5, col: 15, category: "metalloid" },
  { n: 52,  sym: "Te", name: "Tellurium",     mass: "127.60", row: 5, col: 16, category: "metalloid" },
  { n: 53,  sym: "I",  name: "Iodine",        mass: "126.90", row: 5, col: 17, category: "halogen" },
  { n: 54,  sym: "Xe", name: "Xenon",         mass: "131.29", row: 5, col: 18, category: "noble" },

  // Period 6
  { n: 55,  sym: "Cs", name: "Cesium",        mass: "132.91", row: 6, col: 1,  category: "alkali" },
  { n: 56,  sym: "Ba", name: "Barium",        mass: "137.33", row: 6, col: 2,  category: "alkaline" },
  // Col 3 of period 6 = Lanthanoid marker (rendered separately)
  { n: 72,  sym: "Hf", name: "Hafnium",       mass: "178.49", row: 6, col: 4,  category: "transition" },
  { n: 73,  sym: "Ta", name: "Tantalum",      mass: "180.95", row: 6, col: 5,  category: "transition" },
  { n: 74,  sym: "W",  name: "Tungsten",      mass: "183.84", row: 6, col: 6,  category: "transition" },
  { n: 75,  sym: "Re", name: "Rhenium",       mass: "186.21", row: 6, col: 7,  category: "transition" },
  { n: 76,  sym: "Os", name: "Osmium",        mass: "190.23", row: 6, col: 8,  category: "transition" },
  { n: 77,  sym: "Ir", name: "Iridium",       mass: "192.22", row: 6, col: 9,  category: "transition" },
  { n: 78,  sym: "Pt", name: "Platinum",      mass: "195.08", row: 6, col: 10, category: "transition" },
  { n: 79,  sym: "Au", name: "Gold",          mass: "196.97", row: 6, col: 11, category: "transition" },
  { n: 80,  sym: "Hg", name: "Mercury",       mass: "200.59", row: 6, col: 12, category: "transition" },
  { n: 81,  sym: "Tl", name: "Thallium",      mass: "204.38", row: 6, col: 13, category: "post" },
  { n: 82,  sym: "Pb", name: "Lead",          mass: "207.2",  row: 6, col: 14, category: "post" },
  { n: 83,  sym: "Bi", name: "Bismuth",       mass: "208.98", row: 6, col: 15, category: "post" },
  { n: 84,  sym: "Po", name: "Polonium",      mass: "",       row: 6, col: 16, category: "post" },
  { n: 85,  sym: "At", name: "Astatine",      mass: "",       row: 6, col: 17, category: "halogen" },
  { n: 86,  sym: "Rn", name: "Radon",         mass: "",       row: 6, col: 18, category: "noble" },

  // Period 7
  { n: 87,  sym: "Fr", name: "Francium",      mass: "",       row: 7, col: 1,  category: "alkali" },
  { n: 88,  sym: "Ra", name: "Radium",        mass: "",       row: 7, col: 2,  category: "alkaline" },
  // Col 3 of period 7 = Actinoid marker (rendered separately)
  { n: 104, sym: "Rf", name: "Rutherfordium", mass: "",       row: 7, col: 4,  category: "transition" },
  { n: 105, sym: "Db", name: "Dubnium",       mass: "",       row: 7, col: 5,  category: "transition" },
  { n: 106, sym: "Sg", name: "Seaborgium",    mass: "",       row: 7, col: 6,  category: "transition" },
  { n: 107, sym: "Bh", name: "Bohrium",       mass: "",       row: 7, col: 7,  category: "transition" },
  { n: 108, sym: "Hs", name: "Hassium",       mass: "",       row: 7, col: 8,  category: "transition" },
  { n: 109, sym: "Mt", name: "Meitnerium",    mass: "",       row: 7, col: 9,  category: "transition" },
  { n: 110, sym: "Ds", name: "Darmstadtium",  mass: "",       row: 7, col: 10, category: "transition" },
  { n: 111, sym: "Rg", name: "Roentgenium",   mass: "",       row: 7, col: 11, category: "transition" },
  { n: 112, sym: "Cn", name: "Copernicium",   mass: "",       row: 7, col: 12, category: "transition" },
  { n: 113, sym: "Nh", name: "Nihonium",      mass: "",       row: 7, col: 13, category: "post" },
  { n: 114, sym: "Fl", name: "Flerovium",     mass: "",       row: 7, col: 14, category: "post" },
  { n: 115, sym: "Mc", name: "Moscovium",     mass: "",       row: 7, col: 15, category: "post" },
  { n: 116, sym: "Lv", name: "Livermorium",   mass: "",       row: 7, col: 16, category: "post" },
  { n: 117, sym: "Ts", name: "Tennessine",    mass: "",       row: 7, col: 17, category: "halogen" },
  { n: 118, sym: "Og", name: "Oganesson",     mass: "",       row: 7, col: 18, category: "noble" },
];

// Lanthanoids (row 8) and Actinoids (row 9) — rendered in a separate block below main table.
// Use cols 3 through 17 (15 elements across 15 columns).
export const LANTHANOIDS = [
  { n: 57,  sym: "La", name: "Lanthanum",    mass: "138.91" },
  { n: 58,  sym: "Ce", name: "Cerium",       mass: "140.12" },
  { n: 59,  sym: "Pr", name: "Praseodymium", mass: "140.91" },
  { n: 60,  sym: "Nd", name: "Neodymium",    mass: "144.24" },
  { n: 61,  sym: "Pm", name: "Promethium",   mass: ""       },
  { n: 62,  sym: "Sm", name: "Samarium",     mass: "150.36" },
  { n: 63,  sym: "Eu", name: "Europium",     mass: "151.97" },
  { n: 64,  sym: "Gd", name: "Gadolinium",   mass: "157.25" },
  { n: 65,  sym: "Tb", name: "Terbium",      mass: "158.93" },
  { n: 66,  sym: "Dy", name: "Dysprosium",   mass: "162.50" },
  { n: 67,  sym: "Ho", name: "Holmium",      mass: "164.93" },
  { n: 68,  sym: "Er", name: "Erbium",       mass: "167.26" },
  { n: 69,  sym: "Tm", name: "Thulium",      mass: "168.93" },
  { n: 70,  sym: "Yb", name: "Ytterbium",    mass: "173.05" },
  { n: 71,  sym: "Lu", name: "Lutetium",     mass: "174.97" },
];

export const ACTINOIDS = [
  { n: 89,  sym: "Ac", name: "Actinium",      mass: ""       },
  { n: 90,  sym: "Th", name: "Thorium",       mass: "232.04" },
  { n: 91,  sym: "Pa", name: "Protactinium",  mass: "231.04" },
  { n: 92,  sym: "U",  name: "Uranium",       mass: "238.03" },
  { n: 93,  sym: "Np", name: "Neptunium",     mass: ""       },
  { n: 94,  sym: "Pu", name: "Plutonium",     mass: ""       },
  { n: 95,  sym: "Am", name: "Americium",     mass: ""       },
  { n: 96,  sym: "Cm", name: "Curium",        mass: ""       },
  { n: 97,  sym: "Bk", name: "Berkelium",     mass: ""       },
  { n: 98,  sym: "Cf", name: "Californium",   mass: ""       },
  { n: 99,  sym: "Es", name: "Einsteinium",   mass: ""       },
  { n: 100, sym: "Fm", name: "Fermium",       mass: ""       },
  { n: 101, sym: "Md", name: "Mendelevium",   mass: ""       },
  { n: 102, sym: "No", name: "Nobelium",      mass: ""       },
  { n: 103, sym: "Lr", name: "Lawrencium",    mass: ""       },
];

// Color palette for element categories (muted to fit the dark theme)
export const CATEGORY_COLORS = {
  alkali:     { bg: "#7C2D5C", fg: "#FCE7F3", label: "Alkali metals" },
  alkaline:   { bg: "#92400E", fg: "#FEF3C7", label: "Alkaline earth" },
  transition: { bg: "#854D0E", fg: "#FEF9C3", label: "Transition metals" },
  post:       { bg: "#1E3A5F", fg: "#DBEAFE", label: "Post-transition" },
  metalloid:  { bg: "#115E59", fg: "#CCFBF1", label: "Metalloids" },
  nonmetal:   { bg: "#14532D", fg: "#DCFCE7", label: "Nonmetals" },
  halogen:    { bg: "#5B21B6", fg: "#EDE9FE", label: "Halogens" },
  noble:      { bg: "#0E7490", fg: "#CFFAFE", label: "Noble gases" },
  lanthanide: { bg: "#831843", fg: "#FCE7F3", label: "Lanthanoids" },
  actinide:   { bg: "#4C1D95", fg: "#EDE9FE", label: "Actinoids" },
};

// ============================================================
// EQUATIONS — organized to mirror the official College Board sheet.
// Each formula is a plain string (with HTML entities / Unicode) so it renders
// cleanly without needing MathJax or KaTeX.
// ============================================================

export const EQUATION_SECTIONS = [
  {
    title: "Atomic Structure",
    equations: [
      { formula: "E = hν",                      note: "Photon energy" },
      { formula: "c = λν",                      note: "Speed of light" },
      { formula: "F\u2096 ∝ q₁q₂ / r²",          note: "Coulombic force of attraction (or repulsion)" },
    ],
  },
  {
    title: "Gases, Liquids, and Solutions",
    equations: [
      { formula: "P₁V₁ / T₁ = P₂V₂ / T₂",       note: "Combined gas law" },
      { formula: "PV = nRT",                    note: "Ideal gas law" },
      { formula: "P_A = P_total × X_A",         note: "Partial pressure; X_A = moles A / total moles" },
      { formula: "P_total = P_A + P_B + P_C + …", note: "Dalton's law of partial pressures" },
      { formula: "n = m / M",                   note: "Moles from mass and molar mass" },
      { formula: "D = m / V",                   note: "Density" },
      { formula: "KE = ½mv²",                   note: "Kinetic energy" },
      { formula: "M = n_solute / L_solution",   note: "Molarity" },
      { formula: "A = εbc",                     note: "Beer–Lambert law (absorbance)" },
    ],
  },
  {
    title: "Kinetics",
    equations: [
      { formula: "[A]_t − [A]₀ = −kt",          note: "Zero-order integrated rate law" },
      { formula: "ln[A]_t − ln[A]₀ = −kt",      note: "First-order integrated rate law" },
      { formula: "1/[A]_t − 1/[A]₀ = kt",       note: "Second-order integrated rate law" },
      { formula: "t½ = 0.693 / k",              note: "First-order half-life only" },
    ],
  },
  {
    title: "Equilibrium",
    equations: [
      { formula: "K_c = [C]^c [D]^d / [A]^a [B]^b",                 note: "Equilibrium constant (concentrations), aA + bB ⇌ cC + dD" },
      { formula: "K_p = (P_C)^c (P_D)^d / (P_A)^a (P_B)^b",         note: "Equilibrium constant (gas pressures)" },
      { formula: "K_w = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C",        note: "Water autoionization constant" },
      { formula: "pK_w = 14 = pH + pOH at 25 °C",                   note: "" },
      { formula: "pH = −log[H₃O⁺],   pOH = −log[OH⁻]",              note: "" },
      { formula: "K_a = [H₃O⁺][A⁻] / [HA]",                         note: "Acid dissociation constant" },
      { formula: "K_b = [OH⁻][HB⁺] / [B]",                          note: "Base dissociation constant" },
      { formula: "pK_a = −log K_a,   pK_b = −log K_b",              note: "" },
      { formula: "K_w = K_a × K_b,   pK_w = pK_a + pK_b",           note: "Conjugate acid–base relationship" },
      { formula: "pH = pK_a + log ( [A⁻] / [HA] )",                 note: "Henderson–Hasselbalch (buffers)" },
    ],
  },
  {
    title: "Thermodynamics / Electrochemistry",
    equations: [
      { formula: "q = mcΔT",                                             note: "Heat transferred (calorimetry)" },
      { formula: "ΔH°_rxn = Σ ΔH°_f(products) − Σ ΔH°_f(reactants)",     note: "Enthalpy of reaction from heats of formation" },
      { formula: "ΔS°_rxn = Σ S°(products) − Σ S°(reactants)",           note: "Entropy of reaction" },
      { formula: "ΔG°_rxn = Σ ΔG°_f(products) − Σ ΔG°_f(reactants)",     note: "Gibbs free energy from heats of formation" },
      { formula: "ΔG° = ΔH° − TΔS°",                                     note: "Gibbs free energy" },
      { formula: "ΔG° = −RT ln K = −nFE°",                               note: "Links ΔG°, K, and cell potential" },
      { formula: "I = q / t",                                            note: "Current = charge / time" },
      { formula: "E_cell = E°_cell − (RT / nF) ln Q",                    note: "Nernst equation (non-standard conditions)" },
    ],
  },
];

export const CONSTANTS = [
  { symbol: "h",    value: "6.626 × 10⁻³⁴ J·s",      label: "Planck's constant" },
  { symbol: "c",    value: "2.998 × 10⁸ m/s",        label: "Speed of light" },
  { symbol: "N_A",  value: "6.022 × 10²³ mol⁻¹",      label: "Avogadro's number" },
  { symbol: "R",    value: "8.314 J·mol⁻¹·K⁻¹",       label: "Gas constant (SI)" },
  { symbol: "R",    value: "0.08206 L·atm·mol⁻¹·K⁻¹", label: "Gas constant (for PV=nRT in L·atm)" },
  { symbol: "F",    value: "96,485 C / mol e⁻",       label: "Faraday's constant" },
  { symbol: "STP",  value: "273.15 K and 1.0 atm",    label: "Standard temperature and pressure" },
  { symbol: "V_m",  value: "22.4 L/mol",              label: "Molar volume of ideal gas at STP" },
];

export const CONVERSIONS = [
  "1 atm = 760 mm Hg = 760 torr",
  "K = °C + 273.15",
  "1 V = 1 J / 1 C",
  "1 A = 1 C / 1 s",
  "1 Hz = 1 s⁻¹",
];
