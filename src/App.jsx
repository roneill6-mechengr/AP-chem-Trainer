import React, { useState, useEffect, useMemo, useCallback } from "react";
import { ReferenceButton, ReferenceModal } from "./Reference.jsx";
import { CalculatorButton, CalculatorModal } from "./calculator.jsx";

// ============================================================
// CONCEPT & QUESTION POOL
// ============================================================

const UNITS = {
  1: { name: "Atomic Structure & Properties", short: "Atomic Structure", weight: "7–9%" },
  2: { name: "Molecular & Ionic Structure",   short: "Mol/Ionic Structure", weight: "7–9%" },
  3: { name: "Intermolecular Forces & Properties", short: "IMFs & Properties", weight: "18–22%" },
  4: { name: "Chemical Reactions",             short: "Reactions", weight: "7–9%" },
  5: { name: "Kinetics",                        short: "Kinetics", weight: "7–9%" },
  6: { name: "Thermodynamics",                  short: "Thermodynamics", weight: "9–12%" },
  7: { name: "Equilibrium",                     short: "Equilibrium", weight: "7–9%" },
  8: { name: "Acids & Bases",                   short: "Acids & Bases", weight: "11–15%" },
  9: { name: "Applications of Thermodynamics",  short: "Thermo Apps", weight: "7–9%" },
};

// Concept metadata — each concept lives under one unit
const CONCEPTS = {
  // Unit 1
  u1_moles:      { unit: 1, name: "Moles & Molar Mass" },
  u1_mass_spec:  { unit: 1, name: "Mass Spectrometry" },
  u1_econfig:    { unit: 1, name: "Electron Configuration" },
  u1_pes:        { unit: 1, name: "Photoelectron Spectroscopy (PES)" },
  u1_trends:     { unit: 1, name: "Periodic Trends" },
  // Unit 2
  u2_lewis_fc:   { unit: 2, name: "Lewis Structures & Formal Charge" },
  u2_vsepr:      { unit: 2, name: "VSEPR Geometry" },
  u2_hybrid:     { unit: 2, name: "Hybridization" },
  u2_polarity:   { unit: 2, name: "Molecular Polarity" },
  // Unit 3
  u3_imf_type:   { unit: 3, name: "Identifying IMFs" },
  u3_bp_rank:    { unit: 3, name: "Boiling Point Ranking" },
  u3_gas_law:    { unit: 3, name: "Ideal Gas Law" },
  u3_partial_p:  { unit: 3, name: "Partial Pressures" },
  u3_beer:       { unit: 3, name: "Beer–Lambert Law" },
  // Unit 4
  u4_balance:    { unit: 4, name: "Balancing Equations" },
  u4_net_ionic:  { unit: 4, name: "Net Ionic Equations" },
  u4_stoich:     { unit: 4, name: "Stoichiometry" },
  u4_limiting:   { unit: 4, name: "Limiting Reactant" },
  // Unit 5
  u5_rate_law:   { unit: 5, name: "Rate Laws from Data" },
  u5_integrated: { unit: 5, name: "Integrated Rate Laws" },
  u5_arrhenius:  { unit: 5, name: "Arrhenius & Catalysts" },
  u5_mechanism:  { unit: 5, name: "Reaction Mechanisms" },
  // Unit 6
  u6_hess:       { unit: 6, name: "Hess's Law" },
  u6_calorim:    { unit: 6, name: "Calorimetry" },
  u6_bond_en:    { unit: 6, name: "Bond Enthalpies" },
  // Unit 7
  u7_k_expr:     { unit: 7, name: "K Expressions" },
  u7_ice:        { unit: 7, name: "ICE Tables" },
  u7_lechat:     { unit: 7, name: "Le Chatelier's Principle" },
  // Unit 8
  u8_strong_ph:  { unit: 8, name: "Strong Acid/Base pH" },
  u8_weak_ka:    { unit: 8, name: "Weak Acid Ka Problems" },
  u8_buffer:     { unit: 8, name: "Buffers & H–H Equation" },
  u8_titration:  { unit: 8, name: "Titration Curves" },
  // Unit 9
  u9_entropy:    { unit: 9, name: "Entropy Sign Prediction" },
  u9_gibbs:      { unit: 9, name: "Gibbs Free Energy" },
  u9_galvanic:   { unit: 9, name: "Galvanic Cell E°" },
  u9_faraday:    { unit: 9, name: "Faraday's Law / Electrolysis" },
};

// Question pool — each question belongs to a concept.
// type: "mcq" (choices + correct index), "numeric" (answer + tolerance), "frq" (parts)
const QUESTIONS = [
  // ============================ UNIT 1 ============================
  { id: "q1", conceptId: "u1_moles", type: "mcq", difficulty: 1,
    prompt: "How many moles are in 22.4 g of sodium (Na, molar mass 22.99 g/mol)?",
    choices: ["0.974 mol", "1.026 mol", "22.4 mol", "0.487 mol"],
    correct: 0,
    explanation: "Moles = mass ÷ molar mass = 22.4 ÷ 22.99 = 0.974 mol. A common trap is flipping the ratio (choice B = 22.99/22.4)." },
  { id: "q2", conceptId: "u1_moles", type: "numeric", difficulty: 2,
    prompt: "How many atoms are in 5.00 g of carbon-12 (M = 12.00 g/mol)? Express as a coefficient × 10²³ — enter just the coefficient (to 3 sig figs).",
    answer: 2.51, tolerance: 0.05, unitLabel: "× 10²³ atoms",
    explanation: "n = 5.00/12.00 = 0.4167 mol. atoms = 0.4167 × (6.022×10²³) = 2.51×10²³." },
  { id: "q3", conceptId: "u1_moles", type: "mcq", difficulty: 2,
    prompt: "A sample of an unknown element has mass 48.6 g and contains 3.01 × 10²³ atoms. What is its molar mass?",
    choices: ["24.3 g/mol", "48.6 g/mol", "97.2 g/mol", "146 g/mol"],
    correct: 2,
    explanation: "n = 3.01×10²³ / 6.022×10²³ = 0.500 mol. M = mass/n = 48.6/0.500 = 97.2 g/mol (molybdenum)." },

  { id: "q4", conceptId: "u1_mass_spec", type: "numeric", difficulty: 2,
    prompt: "An element has two isotopes: mass 63 amu (69.2% abundance) and mass 65 amu (30.8% abundance). Calculate its average atomic mass in amu.",
    answer: 63.6, tolerance: 0.2, unitLabel: "amu",
    explanation: "M̄ = 63(0.692) + 65(0.308) = 43.6 + 20.0 = 63.6 amu. That's copper." },
  { id: "q5", conceptId: "u1_mass_spec", type: "mcq", difficulty: 2,
    prompt: "A mass spectrum shows two peaks of roughly equal height: one at 79 amu (~50%) and one at 81 amu (~50%). The element is most likely:",
    choices: ["Selenium (78.96)", "Bromine (79.90)", "Krypton (83.80)", "Arsenic (74.92)"],
    correct: 1,
    explanation: "Weighted avg ≈ 80 amu, closest to Br. Bromine's signature is its ~50/50 ⁷⁹Br / ⁸¹Br isotope split — a classic AP pattern." },

  { id: "q6", conceptId: "u1_econfig", type: "mcq", difficulty: 2,
    prompt: "Which is the correct ground-state electron configuration for chromium (Cr, Z = 24)?",
    choices: ["[Ar] 4s² 3d⁴", "[Ar] 4s¹ 3d⁵", "[Ar] 3d⁶", "[Ar] 4s² 3d³ 4p¹"],
    correct: 1,
    explanation: "Cr is a famous exception. One 4s electron gets promoted to 3d, giving a half-filled d⁵ subshell — extra stable." },
  { id: "q7", conceptId: "u1_econfig", type: "mcq", difficulty: 2,
    prompt: "Which element has the ground-state configuration [Ar] 4s¹ 3d¹⁰?",
    choices: ["Nickel (Ni)", "Copper (Cu)", "Zinc (Zn)", "Manganese (Mn)"],
    correct: 1,
    explanation: "Cu is the other famous exception: a completely filled d¹⁰ subshell is extra stable, so 4s donates one electron. Along with Cr, this is the exception you MUST know." },
  { id: "q8", conceptId: "u1_econfig", type: "mcq", difficulty: 1,
    prompt: "What is the ground-state configuration of a neutral phosphorus atom (P, Z = 15)?",
    choices: ["1s² 2s² 2p⁶ 3s² 3p³", "1s² 2s² 2p⁶ 3s² 3p⁵", "1s² 2s² 2p⁶ 3s¹ 3p⁴", "1s² 2s² 2p⁶ 3p⁵"],
    correct: 0,
    explanation: "P has 15 electrons. Fill by Aufbau: 1s² 2s² 2p⁶ 3s² 3p³. Don't skip 3s." },

  { id: "q9", conceptId: "u1_pes", type: "mcq", difficulty: 2,
    prompt: "A PES spectrum shows three peaks at binding energies 104, 6.84, and 0.50 MJ/mol with relative heights 2 : 2 : 1. The element is:",
    choices: ["Lithium (Li)", "Boron (B)", "Carbon (C)", "Nitrogen (N)"],
    correct: 1,
    explanation: "Heights 2, 2, 1 indicate 1s² 2s² 2p¹ = 5 electrons = Boron. Carbon would show 2, 2, 2 and N would show 2, 2, 3." },
  { id: "q10", conceptId: "u1_pes", type: "mcq", difficulty: 2,
    prompt: "On a PES spectrum of oxygen (Z = 8), what are the expected relative peak heights, read from HIGHEST to LOWEST binding energy?",
    choices: ["2, 2, 2", "2, 2, 4", "2, 6", "4, 2, 2"],
    correct: 1,
    explanation: "O: 1s² 2s² 2p⁴. PES peaks = one per subshell. Highest binding energy = innermost = 1s (2 e⁻), then 2s (2 e⁻), then 2p (4 e⁻). Read 2, 2, 4." },

  { id: "q11", conceptId: "u1_trends", type: "mcq", difficulty: 2,
    prompt: "Which of the following has the largest atomic radius?",
    choices: ["Na", "Mg", "K", "Ca"],
    correct: 2,
    explanation: "Radius increases DOWN a group and decreases ACROSS a period. K is one shell larger than Na/Mg and one group left of Ca." },
  { id: "q12", conceptId: "u1_trends", type: "mcq", difficulty: 3,
    prompt: "The successive ionization energies for element X (in kJ/mol) are: 738, 1450, 7730, 10500, 13600. X is most likely in:",
    choices: ["Group 1", "Group 2", "Group 13", "Group 14"],
    correct: 1,
    explanation: "The huge jump from IE₂ (1450) to IE₃ (7730) means removing the third electron breaks into a noble-gas core. X has exactly 2 valence electrons → Group 2. (This profile is magnesium.)" },
  { id: "q13", conceptId: "u1_trends", type: "mcq", difficulty: 3,
    prompt: "Among the isoelectronic species O²⁻, F⁻, Na⁺, and Mg²⁺, which has the SMALLEST radius?",
    choices: ["O²⁻", "F⁻", "Na⁺", "Mg²⁺"],
    correct: 3,
    explanation: "All have 10 electrons (Ne configuration). Radius depends on the nuclear charge pulling on those electrons. More protons = tighter pull = smaller ion. Mg²⁺ (12 p⁺) wins." },

  // ============================ UNIT 2 ============================
  { id: "q14", conceptId: "u2_lewis_fc", type: "mcq", difficulty: 2,
    prompt: "In NF₃ (N central, three N–F single bonds, one lone pair on N), what is the formal charge on nitrogen?",
    choices: ["−1", "0", "+1", "+2"],
    correct: 1,
    explanation: "FC = valence − lone pair e⁻ − ½(bonding e⁻) = 5 − 2 − ½(6) = 0." },
  { id: "q15", conceptId: "u2_lewis_fc", type: "mcq", difficulty: 3,
    prompt: "For carbon monoxide (CO) with a triple bond and one lone pair on each atom, the formal charges on C and O respectively are:",
    choices: ["0 and 0", "+1 and −1", "−1 and +1", "−2 and +2"],
    correct: 2,
    explanation: "C: 4 − 2 − ½(6) = −1. O: 6 − 2 − ½(6) = +1. Charges sum to 0 (neutral molecule). The less-electronegative atom (C) carries the negative — unusual, but that's what the math gives." },

  { id: "q16", conceptId: "u2_vsepr", type: "mcq", difficulty: 1,
    prompt: "The molecular geometry of NH₃ is:",
    choices: ["Tetrahedral", "Trigonal planar", "Trigonal pyramidal", "Bent"],
    correct: 2,
    explanation: "N has 3 bonding pairs + 1 lone pair = 4 electron regions → tetrahedral electron geometry. The lone pair is invisible in molecular geometry, leaving a trigonal pyramid of atoms." },
  { id: "q17", conceptId: "u2_vsepr", type: "mcq", difficulty: 2,
    prompt: "What is the approximate H–O–H bond angle in water?",
    choices: ["90°", "104.5°", "109.5°", "120°"],
    correct: 1,
    explanation: "Two lone pairs on O compress the angle from the ideal tetrahedral 109.5° down to about 104.5°. Lone pairs take up more space than bonding pairs." },
  { id: "q18", conceptId: "u2_vsepr", type: "mcq", difficulty: 3,
    prompt: "SF₄ has molecular geometry:",
    choices: ["Tetrahedral", "Square planar", "See-saw", "Trigonal pyramidal"],
    correct: 2,
    explanation: "S: 4 bonds + 1 lone pair = 5 regions → trigonal bipyramidal electron geometry. The lone pair sits equatorially, giving a see-saw shape." },

  { id: "q19", conceptId: "u2_hybrid", type: "mcq", difficulty: 2,
    prompt: "In CO₂, the carbon atom is ___ hybridized.",
    choices: ["sp", "sp²", "sp³", "sp³d"],
    correct: 0,
    explanation: "C has 2 double bonds, no lone pairs = 2 regions of electron density. Double bonds count as ONE region. 2 regions → sp." },
  { id: "q20", conceptId: "u2_hybrid", type: "mcq", difficulty: 2,
    prompt: "In ethylene (C₂H₄, structure H₂C=CH₂), each carbon is:",
    choices: ["sp", "sp²", "sp³", "sp³d"],
    correct: 1,
    explanation: "Each C has 2 C–H single bonds and 1 C=C double bond = 3 regions. 3 regions → sp²." },

  { id: "q21", conceptId: "u2_polarity", type: "mcq", difficulty: 2,
    prompt: "Which molecule has polar bonds but is NONPOLAR overall?",
    choices: ["H₂O", "HCl", "CCl₄", "NH₃"],
    correct: 2,
    explanation: "CCl₄: four polar C–Cl bonds pointing symmetrically toward the corners of a tetrahedron. Dipoles cancel exactly. H₂O (bent) and NH₃ (pyramidal) have asymmetric dipoles that don't cancel." },
  { id: "q22", conceptId: "u2_polarity", type: "mcq", difficulty: 2,
    prompt: "Which molecule is POLAR?",
    choices: ["BF₃", "CO₂", "CH₄", "NH₃"],
    correct: 3,
    explanation: "BF₃ (trig planar), CO₂ (linear), CH₄ (tetrahedral) are all symmetric — dipoles cancel. NH₃ is trigonal pyramidal with a lone pair on top; dipoles add, giving a net dipole." },

  // ============================ UNIT 3 ============================
  { id: "q23", conceptId: "u3_imf_type", type: "mcq", difficulty: 2,
    prompt: "Which IMF primarily explains water's unusually high boiling point (100°C) compared to H₂S (−60°C)?",
    choices: ["London dispersion", "Dipole–dipole", "Hydrogen bonding", "Ion–dipole"],
    correct: 2,
    explanation: "H₂O has H bonded to O with lone pairs → hydrogen bonding. H₂S has H–S, and sulfur is NOT N, O, or F, so no hydrogen bonding. H-bonding is the difference." },
  { id: "q24", conceptId: "u3_imf_type", type: "mcq", difficulty: 1,
    prompt: "What is the strongest IMF between two molecules of Cl₂?",
    choices: ["London dispersion", "Dipole–dipole", "Hydrogen bonding", "Ion–dipole"],
    correct: 0,
    explanation: "Cl₂ is nonpolar (two identical atoms). No permanent dipole → no dipole-dipole. Every molecule has LDF, and for nonpolar molecules, LDF is the only IMF." },
  { id: "q25", conceptId: "u3_imf_type", type: "mcq", difficulty: 2,
    prompt: "Which liquid has the highest viscosity at room temperature?",
    choices: ["Pentane (C₅H₁₂)", "Ethanol (C₂H₅OH)", "Glycerol (C₃H₅(OH)₃)", "Octane (C₈H₁₈)"],
    correct: 2,
    explanation: "Glycerol has THREE –OH groups → extensive hydrogen bonding. Ethanol has one. Alkanes have only LDF. Viscosity tracks IMF strength." },

  { id: "q26", conceptId: "u3_bp_rank", type: "mcq", difficulty: 2,
    prompt: "Rank these from LOWEST to HIGHEST boiling point:  CH₄,  CH₃Cl,  CH₃OH",
    choices: ["CH₄ < CH₃Cl < CH₃OH", "CH₄ < CH₃OH < CH₃Cl", "CH₃OH < CH₃Cl < CH₄", "CH₃Cl < CH₃OH < CH₄"],
    correct: 0,
    explanation: "CH₄ (nonpolar, LDF only) < CH₃Cl (polar, dipole-dipole) < CH₃OH (H-bonding, strongest here). All have similar molar mass, so IMF strength dictates the ranking." },
  { id: "q27", conceptId: "u3_bp_rank", type: "mcq", difficulty: 3,
    prompt: "Which of these has the HIGHEST boiling point?",
    choices: ["C₄H₁₀ (butane)", "CH₃OH (methanol)", "C₅H₁₂ (pentane)", "C₈H₁₈ (octane)"],
    correct: 3,
    explanation: "Classic trap! Methanol H-bonds (BP 65°C) but is small. Octane (BP 125°C) has massive LDF from its much larger size — enough to beat methanol. H-bonding doesn't always win." },

  { id: "q28", conceptId: "u3_gas_law", type: "numeric", difficulty: 2,
    prompt: "A 2.50 L container holds 0.100 mol of gas at 300 K. What is the pressure in atm? (R = 0.0821 L·atm/mol·K)",
    answer: 0.985, tolerance: 0.03, unitLabel: "atm",
    explanation: "P = nRT/V = (0.100)(0.0821)(300)/2.50 = 0.985 atm." },
  { id: "q29", conceptId: "u3_gas_law", type: "mcq", difficulty: 2,
    prompt: "A gas sample at 1.00 atm and 300 K is heated to 450 K at constant volume. The new pressure is:",
    choices: ["0.667 atm", "1.00 atm", "1.50 atm", "2.00 atm"],
    correct: 2,
    explanation: "Constant V, n: P/T = const → P₂ = P₁(T₂/T₁) = 1.00 × (450/300) = 1.50 atm. MUST use absolute (Kelvin) temperatures." },
  { id: "q30", conceptId: "u3_gas_law", type: "numeric", difficulty: 3,
    prompt: "Calculate the density of CO₂ gas (M = 44.0 g/mol) at 25°C (298 K) and 1.00 atm, in g/L.",
    answer: 1.80, tolerance: 0.05, unitLabel: "g/L",
    explanation: "d = PM/RT = (1.00)(44.0)/((0.0821)(298)) = 1.80 g/L. Derive from PV=nRT by substituting n = m/M and rearranging." },

  { id: "q31", conceptId: "u3_partial_p", type: "mcq", difficulty: 2,
    prompt: "A gas mixture contains 0.200 mol N₂ and 0.600 mol O₂ at a total pressure of 2.00 atm. What is the partial pressure of N₂?",
    choices: ["0.500 atm", "0.667 atm", "1.50 atm", "2.00 atm"],
    correct: 0,
    explanation: "Mole fraction N₂ = 0.200/(0.200+0.600) = 0.250. P(N₂) = 0.250 × 2.00 = 0.500 atm. Mole fraction = pressure fraction." },
  { id: "q32", conceptId: "u3_partial_p", type: "numeric", difficulty: 2,
    prompt: "A 1.00 L container holds 0.040 mol He and 0.060 mol Ar at 273 K. What is the total pressure in atm?",
    answer: 2.24, tolerance: 0.05, unitLabel: "atm",
    explanation: "Dalton: total moles = 0.100. P = nRT/V = (0.100)(0.0821)(273)/1.00 = 2.24 atm. Partial pressures add to total." },

  { id: "q33", conceptId: "u3_beer", type: "numeric", difficulty: 2,
    prompt: "A solution has absorbance A = 0.450 at 550 nm. Molar absorptivity ε = 5000 M⁻¹cm⁻¹ and path length b = 1.00 cm. What is the concentration in M? Enter just the coefficient of × 10⁻⁵.",
    answer: 9.0, tolerance: 0.3, unitLabel: "× 10⁻⁵ M",
    explanation: "c = A/(ε·b) = 0.450/(5000 × 1.00) = 9.0×10⁻⁵ M. Beer's Law is linear in c, so you can also read an unknown's concentration off a standard curve." },
  { id: "q34", conceptId: "u3_beer", type: "mcq", difficulty: 1,
    prompt: "If you dilute a colored solution by a factor of 2 (keeping path length the same), its absorbance will:",
    choices: ["Double", "Stay the same", "Halve", "Decrease by a factor of 4"],
    correct: 2,
    explanation: "A = εbc. Absorbance is directly proportional to concentration. Halve c → halve A." },

  // ============================ UNIT 4 ============================
  { id: "q35", conceptId: "u4_balance", type: "mcq", difficulty: 2,
    prompt: "Balance: __ C₂H₆ + __ O₂ → __ CO₂ + __ H₂O. The smallest whole-number coefficients are:",
    choices: ["1, 3, 2, 3", "2, 7, 4, 6", "1, 7, 2, 3", "2, 5, 2, 6"],
    correct: 1,
    explanation: "2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O. Check: C 4=4, H 12=12, O 14=14. ✓" },
  { id: "q36", conceptId: "u4_balance", type: "mcq", difficulty: 2,
    prompt: "What is the SUM of the smallest whole-number coefficients in the balanced equation?  __ Al + __ HCl → __ AlCl₃ + __ H₂",
    choices: ["7", "11", "13", "15"],
    correct: 2,
    explanation: "2 Al + 6 HCl → 2 AlCl₃ + 3 H₂.  Sum = 2+6+2+3 = 13." },

  { id: "q37", conceptId: "u4_net_ionic", type: "mcq", difficulty: 2,
    prompt: "What is the NET ionic equation when aqueous AgNO₃ is mixed with aqueous NaCl?",
    choices: [
      "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
      "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
      "Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻",
      "Na⁺(aq) + NO₃⁻(aq) → NaNO₃(aq)"
    ],
    correct: 0,
    explanation: "AgCl is insoluble — the only thing that changes. Na⁺ and NO₃⁻ are spectators (present on both sides). Cross them out; the net ionic shows only the precipitation event." },
  { id: "q38", conceptId: "u4_net_ionic", type: "mcq", difficulty: 2,
    prompt: "Which mixture produces NO reaction (no precipitate, no gas, no water)?",
    choices: ["KCl(aq) + AgNO₃(aq)", "NaOH(aq) + HCl(aq)", "KNO₃(aq) + NaCl(aq)", "BaCl₂(aq) + Na₂SO₄(aq)"],
    correct: 2,
    explanation: "All four ions (K⁺, NO₃⁻, Na⁺, Cl⁻) are soluble pairs — pure spectators. Nothing precipitates, nothing reacts." },

  { id: "q39", conceptId: "u4_stoich", type: "numeric", difficulty: 2,
    prompt: "How many grams of H₂O are produced when 8.00 g of CH₄ burns completely? CH₄ + 2 O₂ → CO₂ + 2 H₂O. (M: CH₄ = 16.0, H₂O = 18.0)",
    answer: 18.0, tolerance: 0.3, unitLabel: "g",
    explanation: "8.00 g / 16.0 g/mol = 0.500 mol CH₄. Ratio 1:2 with H₂O → 1.00 mol H₂O. × 18.0 g/mol = 18.0 g." },

  { id: "q40", conceptId: "u4_limiting", type: "mcq", difficulty: 3,
    prompt: "2.0 mol N₂ reacts with 5.0 mol H₂ to form NH₃:  N₂ + 3 H₂ → 2 NH₃. What is the limiting reactant and how much NH₃ forms?",
    choices: [
      "N₂ is limiting; 4.0 mol NH₃ forms",
      "H₂ is limiting; 3.33 mol NH₃ forms",
      "N₂ is limiting; 2.0 mol NH₃ forms",
      "H₂ is limiting; 5.0 mol NH₃ forms"
    ],
    correct: 1,
    explanation: "Test each: from 2.0 mol N₂ → 2.0 × (2/1) = 4.0 mol NH₃. From 5.0 mol H₂ → 5.0 × (2/3) = 3.33 mol NH₃. Smaller output = limiting. H₂ runs out first, 3.33 mol NH₃ forms." },
  { id: "q41", conceptId: "u4_limiting", type: "numeric", difficulty: 3,
    prompt: "4.0 g of H₂ reacts with 32.0 g of O₂:  2 H₂ + O₂ → 2 H₂O. How many grams of H₂O form? (M: H₂ = 2.0, O₂ = 32.0, H₂O = 18.0)",
    answer: 36.0, tolerance: 0.5, unitLabel: "g",
    explanation: "2.0 mol H₂, 1.0 mol O₂. H₂ needs 1.0 mol O₂ (ratio 2:1) — exactly what's available, so they're in stoichiometric balance. Both limit. Produce 2.0 mol H₂O = 36.0 g." },

  // ============================ UNIT 5 ============================
  { id: "q42", conceptId: "u5_rate_law", type: "mcq", difficulty: 3,
    prompt: "Trials for A + B → products:\n[A]=0.10, [B]=0.10, rate=0.002\n[A]=0.20, [B]=0.10, rate=0.008\n[A]=0.10, [B]=0.20, rate=0.002\nThe rate law is:",
    choices: ["rate = k[A][B]", "rate = k[A]²[B]", "rate = k[A]²", "rate = k[A][B]²"],
    correct: 2,
    explanation: "Trial 1→2: [A] doubled, rate quadrupled → order 2 in A. Trial 1→3: [B] doubled, rate unchanged → order 0 in B (doesn't appear). Rate = k[A]²." },
  { id: "q43", conceptId: "u5_rate_law", type: "mcq", difficulty: 2,
    prompt: "For A → products, if doubling [A] doubles the rate, the reaction is:",
    choices: ["Zero order in A", "First order in A", "Second order in A", "Third order in A"],
    correct: 1,
    explanation: "Rate ratio = (conc ratio)^order.  2 = 2¹, so order = 1 (first order)." },

  { id: "q44", conceptId: "u5_integrated", type: "numeric", difficulty: 2,
    prompt: "A first-order reaction has k = 0.0200 s⁻¹. What is the half-life in seconds?",
    answer: 34.7, tolerance: 1.0, unitLabel: "s",
    explanation: "t½ = 0.693/k = 0.693/0.0200 = 34.65 s. Only first-order half-lives are independent of starting concentration." },
  { id: "q45", conceptId: "u5_integrated", type: "mcq", difficulty: 2,
    prompt: "For a FIRST-order reaction, which plot gives a straight line?",
    choices: ["[A] vs t", "ln[A] vs t", "1/[A] vs t", "[A]² vs t"],
    correct: 1,
    explanation: "Integrated first-order: ln[A] = ln[A]₀ − kt. Linear in ln[A] vs t. (Zero order: [A] vs t. Second: 1/[A] vs t.)" },

  { id: "q46", conceptId: "u5_arrhenius", type: "mcq", difficulty: 2,
    prompt: "A catalyst does which of the following?",
    choices: ["Changes ΔH of the reaction", "Changes the equilibrium constant K", "Lowers the activation energy Eₐ", "Increases the yield of product"],
    correct: 2,
    explanation: "A catalyst provides an alternative pathway with lower Eₐ. It does NOT change ΔH, K, or equilibrium yield. It just gets you there faster." },

  { id: "q47", conceptId: "u5_mechanism", type: "mcq", difficulty: 3,
    prompt: "Mechanism:\nStep 1 (slow): A + B → C\nStep 2 (fast): C + B → D\nWhat is the overall rate law?",
    choices: ["rate = k[A][B]²", "rate = k[A][B]", "rate = k[C][B]", "rate = k[D]"],
    correct: 1,
    explanation: "The slow step is rate-determining. Its rate law comes directly from its molecularity: rate = k[A][B]. The fast step doesn't control overall rate." },

  // ============================ UNIT 6 ============================
  { id: "q48", conceptId: "u6_hess", type: "numeric", difficulty: 3,
    prompt: "Given ΔH°f: CO₂ = −393.5, H₂O = −241.8, CH₄ = −74.8 (all kJ/mol). Calculate ΔH°rxn in kJ for:  CH₄ + 2 O₂ → CO₂ + 2 H₂O",
    answer: -802.3, tolerance: 2, unitLabel: "kJ",
    explanation: "ΔH°rxn = [ΔH°f(CO₂) + 2·ΔH°f(H₂O)] − [ΔH°f(CH₄) + 2·ΔH°f(O₂)] = [−393.5 + 2(−241.8)] − [−74.8 + 0] = −877.1 − (−74.8) = −802.3 kJ. Remember: ΔH°f(O₂) = 0 since O₂ is an element in its standard state." },
  { id: "q49", conceptId: "u6_hess", type: "mcq", difficulty: 1,
    prompt: "The standard enthalpy of formation (ΔH°f) of O₂(g) is:",
    choices: ["Positive", "Negative", "Zero", "Not defined"],
    correct: 2,
    explanation: "By definition, ΔH°f of any element in its standard state is exactly zero. O₂(g) is the standard state of oxygen. Favorite AP detail." },

  { id: "q50", conceptId: "u6_calorim", type: "numeric", difficulty: 2,
    prompt: "50.0 g of water at 20.0°C absorbs heat and warms to 35.0°C. How much heat was absorbed? (c_water = 4.18 J/g·°C) Answer in joules.",
    answer: 3135, tolerance: 50, unitLabel: "J",
    explanation: "q = m·c·ΔT = 50.0 × 4.18 × 15.0 = 3135 J ≈ 3.14 kJ." },
  { id: "q51", conceptId: "u6_calorim", type: "mcq", difficulty: 2,
    prompt: "In a coffee-cup calorimeter, a reaction causes the water to WARM UP. The reaction is:",
    choices: ["Endothermic; q_rxn > 0", "Endothermic; q_rxn < 0", "Exothermic; q_rxn > 0", "Exothermic; q_rxn < 0"],
    correct: 3,
    explanation: "Water warmed → heat flowed INTO the water → FROM the reaction. Reaction lost heat = exothermic, so q_rxn is negative (q_water is positive). Sign convention is the #1 calorimetry error on FRQs — always label q_rxn vs q_water." },

  { id: "q52", conceptId: "u6_bond_en", type: "numeric", difficulty: 3,
    prompt: "Estimate ΔH in kJ for:  H₂(g) + Cl₂(g) → 2 HCl(g). Bond enthalpies (kJ/mol): H–H = 436, Cl–Cl = 243, H–Cl = 431.",
    answer: -183, tolerance: 5, unitLabel: "kJ",
    explanation: "ΔH ≈ Σ(broken) − Σ(formed) = (436 + 243) − 2(431) = 679 − 862 = −183 kJ. Breaking bonds costs energy; forming them releases it." },

  // ============================ UNIT 7 ============================
  { id: "q53", conceptId: "u7_k_expr", type: "mcq", difficulty: 2,
    prompt: "For:  CaCO₃(s) ⇌ CaO(s) + CO₂(g), what is the equilibrium expression?",
    choices: ["K = [CO₂][CaO]/[CaCO₃]", "K = [CO₂]", "K = [CaO][CO₂]", "K = 1/[CO₂]"],
    correct: 1,
    explanation: "Pure solids and liquids do NOT appear in K. Only CO₂(g) remains in the expression." },
  { id: "q54", conceptId: "u7_k_expr", type: "mcq", difficulty: 2,
    prompt: "For:  2 NO(g) + O₂(g) ⇌ 2 NO₂(g), the equilibrium expression is:",
    choices: ["K = [NO₂]²/([NO]² [O₂])", "K = [NO₂]/([NO][O₂])", "K = [NO][O₂]/[NO₂]", "K = 2[NO₂]/(2[NO] + [O₂])"],
    correct: 0,
    explanation: "K = [products]^coef / [reactants]^coef. Each species is raised to its stoichiometric coefficient." },

  { id: "q55", conceptId: "u7_ice", type: "numeric", difficulty: 3,
    prompt: "Initial [A] = 0.100 M for A ⇌ B, with K = 0.50. What is [A] at equilibrium in M? (3 sig figs)",
    answer: 0.0667, tolerance: 0.005, unitLabel: "M",
    explanation: "ICE: [A]=0.100−x, [B]=x. K = x/(0.100−x) = 0.50 → x = 0.050 − 0.5x → 1.5x = 0.050 → x = 0.0333. [A] = 0.100 − 0.0333 = 0.0667 M." },

  { id: "q56", conceptId: "u7_lechat", type: "mcq", difficulty: 2,
    prompt: "For the exothermic reaction  N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), which change INCREASES the equilibrium yield of NH₃?",
    choices: ["Increasing temperature", "Decreasing total pressure", "Increasing total pressure", "Removing N₂"],
    correct: 2,
    explanation: "Increasing P shifts toward fewer moles of gas (4 reactant moles → 2 product moles) → favors NH₃. Increasing T shifts AWAY in an exothermic reaction, removing product would too — both decrease yield." },
  { id: "q57", conceptId: "u7_lechat", type: "mcq", difficulty: 2,
    prompt: "Which of the following actually CHANGES the numerical value of K?",
    choices: ["Adding more reactant", "Changing the total pressure", "Adding a catalyst", "Changing the temperature"],
    correct: 3,
    explanation: "Only temperature changes K itself. Everything else shifts the position of equilibrium but K remains constant." },

  // ============================ UNIT 8 ============================
  { id: "q58", conceptId: "u8_strong_ph", type: "numeric", difficulty: 1,
    prompt: "What is the pH of a 0.010 M HCl solution?",
    answer: 2.00, tolerance: 0.05, unitLabel: "pH",
    explanation: "HCl is a strong acid → fully dissociates → [H⁺] = 0.010 M. pH = −log(0.010) = 2.00." },
  { id: "q59", conceptId: "u8_strong_ph", type: "numeric", difficulty: 2,
    prompt: "What is the pH of a 0.0050 M NaOH solution at 25°C?",
    answer: 11.70, tolerance: 0.05, unitLabel: "pH",
    explanation: "NaOH is strong → [OH⁻] = 0.0050 M. pOH = −log(0.0050) = 2.30. pH = 14.00 − 2.30 = 11.70." },

  { id: "q60", conceptId: "u8_weak_ka", type: "numeric", difficulty: 3,
    prompt: "Calculate the pH of 0.100 M acetic acid. Ka = 1.8 × 10⁻⁵. (Assume x ≪ 0.100.)",
    answer: 2.87, tolerance: 0.05, unitLabel: "pH",
    explanation: "ICE: x²/0.100 ≈ 1.8×10⁻⁵ → x² = 1.8×10⁻⁶ → x = [H⁺] = 1.34×10⁻³ M. pH = −log(1.34×10⁻³) = 2.87. Check 5% rule: 1.34×10⁻³/0.100 = 1.3% — safely under 5%, assumption valid." },
  { id: "q61", conceptId: "u8_weak_ka", type: "mcq", difficulty: 2,
    prompt: "Which Ka corresponds to the STRONGEST weak acid?",
    choices: ["1.0 × 10⁻²", "1.0 × 10⁻⁵", "1.0 × 10⁻⁷", "1.0 × 10⁻¹⁰"],
    correct: 0,
    explanation: "Larger Ka → more dissociation → stronger acid. 10⁻² is the largest here. (Smaller pKa also = stronger acid.)" },

  { id: "q62", conceptId: "u8_buffer", type: "numeric", difficulty: 2,
    prompt: "A buffer contains 0.10 M acetic acid (CH₃COOH) and 0.10 M acetate (CH₃COO⁻). pKa = 4.74. What is the pH?",
    answer: 4.74, tolerance: 0.05, unitLabel: "pH",
    explanation: "Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA]) = 4.74 + log(1) = 4.74. When [conjugate base] = [acid], pH = pKa exactly. This is also the half-equivalence point." },
  { id: "q63", conceptId: "u8_buffer", type: "mcq", difficulty: 3,
    prompt: "At the HALF-EQUIVALENCE point of a weak acid / strong base titration, the pH equals:",
    choices: ["7", "pKa of the weak acid", "pKb of the conjugate base", "14 − pKa"],
    correct: 1,
    explanation: "At half-eq, exactly half the weak acid has been converted to conjugate base → [HA] = [A⁻] → log term = 0 → pH = pKa. Read Ka right off a titration curve." },

  { id: "q64", conceptId: "u8_titration", type: "mcq", difficulty: 2,
    prompt: "In the titration of a weak acid with a strong base, the pH at the EQUIVALENCE point is:",
    choices: ["< 7 (acidic)", "= 7 (neutral)", "> 7 (basic)", "Undefined without data"],
    correct: 2,
    explanation: "At equivalence, all the weak acid has been converted to its conjugate base — a weak base. It hydrolyzes water, making the solution slightly basic. pH > 7." },
  { id: "q65", conceptId: "u8_titration", type: "mcq", difficulty: 2,
    prompt: "A salt of a STRONG acid and WEAK base (like NH₄Cl) dissolved in water gives a solution that is:",
    choices: ["Strongly basic", "Slightly basic", "Neutral", "Slightly acidic"],
    correct: 3,
    explanation: "The weak-base conjugate (NH₄⁺) hydrolyzes: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺, producing H⁺. Cl⁻ is the conjugate of a strong acid — doesn't hydrolyze. Net: slightly acidic." },

  // ============================ UNIT 9 ============================
  { id: "q66", conceptId: "u9_entropy", type: "mcq", difficulty: 2,
    prompt: "For:  2 H₂O(l) → 2 H₂(g) + O₂(g), the sign of ΔS° is:",
    choices: ["Negative", "Zero", "Positive", "Cannot be determined"],
    correct: 2,
    explanation: "Liquid → gas increases entropy dramatically. Also, 2 mol liquid → 3 mol gas: more moles of gas = higher entropy. Both effects positive → ΔS° > 0." },
  { id: "q67", conceptId: "u9_entropy", type: "mcq", difficulty: 2,
    prompt: "Which reaction has the MOST NEGATIVE ΔS°?",
    choices: [
      "N₂(g) + 3 H₂(g) → 2 NH₃(g)",
      "2 H₂O(l) → 2 H₂(g) + O₂(g)",
      "CaCO₃(s) → CaO(s) + CO₂(g)",
      "H₂O(l) → H₂O(g)"
    ],
    correct: 0,
    explanation: "Going from 4 mol gas → 2 mol gas is a big entropy DECREASE. The other three all increase moles of gas, so ΔS° is positive for them." },

  { id: "q68", conceptId: "u9_gibbs", type: "mcq", difficulty: 2,
    prompt: "A reaction has ΔH > 0 and ΔS > 0. At what temperatures is it spontaneous?",
    choices: ["All temperatures", "Low temperatures only", "High temperatures only", "Never"],
    correct: 2,
    explanation: "ΔG = ΔH − TΔS. With ΔH>0 and ΔS>0, need TΔS > ΔH → T > ΔH/ΔS. Only at high enough T does TΔS dominate." },
  { id: "q69", conceptId: "u9_gibbs", type: "numeric", difficulty: 3,
    prompt: "Calculate ΔG° at 298 K for a reaction with ΔH° = −50.0 kJ/mol and ΔS° = −100 J/(K·mol). Answer in kJ/mol.",
    answer: -20.2, tolerance: 0.5, unitLabel: "kJ/mol",
    explanation: "ΔG° = ΔH° − TΔS° = −50.0 kJ/mol − (298)(−100 J/K/mol)(1 kJ/1000 J) = −50.0 + 29.8 = −20.2 kJ/mol. The unit conversion of J↔kJ is the most common error." },

  { id: "q70", conceptId: "u9_galvanic", type: "mcq", difficulty: 2,
    prompt: "Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, what is E°_cell for Zn + Cu²⁺ → Zn²⁺ + Cu?",
    choices: ["−1.10 V", "−0.42 V", "+0.42 V", "+1.10 V"],
    correct: 3,
    explanation: "Cu²⁺ → Cu is reduction (cathode); Zn → Zn²⁺ is oxidation (anode). E°_cell = E°_cathode − E°_anode = 0.34 − (−0.76) = +1.10 V. Do NOT flip the sign of the anode — the subtraction handles it." },
  { id: "q71", conceptId: "u9_galvanic", type: "mcq", difficulty: 1,
    prompt: "In a galvanic (voltaic) cell, oxidation occurs at the:",
    choices: ["Cathode (positive terminal)", "Cathode (negative terminal)", "Anode (positive terminal)", "Anode (negative terminal)"],
    correct: 3,
    explanation: "'An Ox, Red Cat' — oxidation at anode, reduction at cathode. In a galvanic cell, anode is negative (electrons LEAVE from here through the wire)." },

  { id: "q72", conceptId: "u9_faraday", type: "numeric", difficulty: 3,
    prompt: "How many grams of copper deposit when 2.00 A flows for 965 s through CuSO₄ solution? Cu²⁺ + 2e⁻ → Cu. F = 96485 C/mol; M_Cu = 63.5 g/mol.",
    answer: 0.635, tolerance: 0.02, unitLabel: "g",
    explanation: "Charge = I·t = 2.00 × 965 = 1930 C. mol e⁻ = 1930/96485 = 0.0200 mol. mol Cu = 0.0200/2 = 0.0100 mol (2 e⁻ per Cu). Mass = 0.0100 × 63.5 = 0.635 g." },

  // ============================ FRQ-style multi-part problems ============================
  { id: "frq1", conceptId: "u3_gas_law", type: "frq", difficulty: 3,
    prompt: "A 3.50 g sample of a gaseous hydrocarbon occupies 1.20 L at 25°C (298 K) and 1.00 atm. Answer each part:",
    parts: [
      { id: "a", type: "numeric", prompt: "(a) How many moles of gas are present? (Use PV=nRT; R = 0.0821 L·atm/mol·K)",
        answer: 0.0491, tolerance: 0.002, unitLabel: "mol",
        explanation: "n = PV/RT = (1.00)(1.20)/((0.0821)(298)) = 0.0491 mol." },
      { id: "b", type: "numeric", prompt: "(b) What is the molar mass of the hydrocarbon in g/mol?",
        answer: 71.3, tolerance: 1.5, unitLabel: "g/mol",
        explanation: "M = mass/mol = 3.50/0.0491 = 71.3 g/mol." },
      { id: "c", type: "mcq", prompt: "(c) Which hydrocarbon matches this molar mass?",
        choices: ["CH₄ (16)", "C₂H₆ (30)", "C₄H₁₀ (58)", "C₅H₁₂ (72)"],
        correct: 3,
        explanation: "71.3 g/mol matches C₅H₁₂ (pentane) most closely (72 g/mol)." }
    ],
    explanation: "This is a classic ideal-gas identification chain: pressure/volume/temperature → moles → molar mass → identify compound." },
  { id: "frq2", conceptId: "u5_rate_law", type: "frq", difficulty: 3,
    prompt: "For A + B → products, initial-rate data (in M/s) at 25°C:\n  Trial 1: [A]=0.10, [B]=0.10, rate=4.0×10⁻⁴\n  Trial 2: [A]=0.20, [B]=0.10, rate=1.6×10⁻³\n  Trial 3: [A]=0.10, [B]=0.30, rate=4.0×10⁻⁴",
    parts: [
      { id: "a", type: "mcq", prompt: "(a) What is the order with respect to A?",
        choices: ["0", "1", "2", "3"], correct: 2,
        explanation: "Trial 1→2: [A] doubled, rate went from 4.0×10⁻⁴ to 1.6×10⁻³ (×4). 2² = 4 → order 2 in A." },
      { id: "b", type: "mcq", prompt: "(b) What is the order with respect to B?",
        choices: ["0", "1", "2", "3"], correct: 0,
        explanation: "Trial 1→3: [B] tripled, rate unchanged. 3⁰ = 1 → order 0 in B (B is not in the rate law)." },
      { id: "c", type: "numeric", prompt: "(c) What is the rate constant k in M⁻¹·s⁻¹?",
        answer: 0.040, tolerance: 0.005, unitLabel: "M⁻¹·s⁻¹",
        explanation: "rate = k[A]². Using Trial 1: 4.0×10⁻⁴ = k(0.10)² = k(0.01) → k = 0.040 M⁻¹·s⁻¹. Units: rate is M/s, [A]² is M², so k is M⁻¹·s⁻¹." }
    ],
    explanation: "Determining a rate law from experimental data is a centerpiece AP skill. Always isolate one variable per comparison." },
  { id: "frq3", conceptId: "u8_buffer", type: "frq", difficulty: 3,
    prompt: "A buffer is prepared by mixing 100.0 mL of 0.200 M acetic acid (HA) with 100.0 mL of 0.100 M sodium acetate (NaA). Ka(acetic) = 1.8×10⁻⁵ so pKa = 4.74.",
    parts: [
      { id: "a", type: "numeric", prompt: "(a) What is the pH of the initial buffer? (2 decimal places)",
        answer: 4.44, tolerance: 0.05, unitLabel: "pH",
        explanation: "After mixing equal volumes, concentrations halve: [HA] = 0.100 M, [A⁻] = 0.0500 M. pH = 4.74 + log(0.0500/0.100) = 4.74 + log(0.5) = 4.74 − 0.301 = 4.44." },
      { id: "b", type: "mcq", prompt: "(b) If a small amount of HCl is added, what happens to the pH?",
        choices: ["Drops sharply", "Decreases slightly", "Stays exactly the same", "Increases slightly"],
        correct: 1,
        explanation: "A buffer RESISTS pH change. Added H⁺ is neutralized by acetate (A⁻ + H⁺ → HA), but the ratio [A⁻]/[HA] decreases slightly, so pH decreases slightly." },
      { id: "c", type: "mcq", prompt: "(c) Which [A⁻]:[HA] ratio would give a pH of 4.74?",
        choices: ["1:2", "1:1", "2:1", "10:1"],
        correct: 1,
        explanation: "pH = pKa when [A⁻] = [HA], i.e., ratio 1:1. Log(1) = 0, so the correction term vanishes." }
    ],
    explanation: "Buffers revolve around Henderson-Hasselbalch. The key skill is translating volume mixing into final concentrations, then applying the equation." },
];

// ============================================================
// HELPERS
// ============================================================

const conceptIds = Object.keys(CONCEPTS);

function defaultProgress() {
  const concepts = {};
  for (const id of conceptIds) {
    concepts[id] = {
      attempts: 0,
      firstTryCorrect: 0,
      eventualCorrect: 0,
      incorrect: 0,
      masteryScore: 0,
      streak: 0,
      lastSeen: 0,
      seenQuestionIds: [],
    };
  }
  return {
    concepts,
    totals: {
      questionsAnswered: 0,
      firstTryCorrect: 0,
      sessions: 0,
      createdAt: Date.now(),
      lastSession: 0,
    },
    history: [], // last ~50 attempts
  };
}

function masteryLevel(score) {
  if (score >= 85) return { label: "Mastered",   tier: 4, color: "#10B981", bg: "rgba(16,185,129,0.12)" };
  if (score >= 60) return { label: "Proficient", tier: 3, color: "#14B8A6", bg: "rgba(20,184,166,0.12)" };
  if (score >= 30) return { label: "Developing", tier: 2, color: "#F59E0B", bg: "rgba(245,158,11,0.14)" };
  return            { label: "Weak",        tier: 1, color: "#EF4444", bg: "rgba(239,68,68,0.12)" };
}

function masteryPointsFor(outcome, difficulty) {
  // outcome: "first_try" | "eventual" | "wrong"
  if (outcome === "first_try") return 10 + 5 * difficulty; // 15, 20, 25
  if (outcome === "eventual")  return 5;
  return -10; // wrong
}

function unitMastery(progress, unitNum) {
  const ids = conceptIds.filter(id => CONCEPTS[id].unit === unitNum);
  if (!ids.length) return 0;
  const sum = ids.reduce((acc, id) => acc + progress.concepts[id].masteryScore, 0);
  return sum / ids.length;
}

function overallMastery(progress) {
  const sum = conceptIds.reduce((acc, id) => acc + progress.concepts[id].masteryScore, 0);
  return sum / conceptIds.length;
}

function questionsByConcept(conceptId) {
  return QUESTIONS.filter(q => q.conceptId === conceptId);
}

function pickNextQuestion(progress, { mode, unitFilter, lockedConceptId, excludeIds = new Set() }) {
  // If locked, pick a variant from the locked concept, preferring ones not in seenQuestionIds
  if (lockedConceptId) {
    const pool = questionsByConcept(lockedConceptId);
    if (pool.length === 0) return null;
    const seen = new Set(progress.concepts[lockedConceptId].seenQuestionIds || []);
    let candidates = pool.filter(q => !seen.has(q.id) && !excludeIds.has(q.id));
    if (candidates.length === 0) candidates = pool; // cycled through all — reuse
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  // Build eligible concept pool based on mode
  let eligible = conceptIds;
  if (mode === "unit" && unitFilter) {
    eligible = conceptIds.filter(id => CONCEPTS[id].unit === unitFilter);
  } else if (mode === "weak") {
    eligible = conceptIds.filter(id => progress.concepts[id].masteryScore < 60);
    if (eligible.length === 0) eligible = conceptIds; // everything strong, fall back
  }

  // Weighted selection: favor lower mastery within eligible set (mode !== "random")
  let chosenConceptId;
  if (mode === "random") {
    chosenConceptId = eligible[Math.floor(Math.random() * eligible.length)];
  } else {
    const weights = eligible.map(id => {
      const ms = progress.concepts[id].masteryScore;
      // Lower mastery → higher weight. Minimum floor so mastered concepts still appear rarely.
      return Math.max(100 - ms, 10);
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    chosenConceptId = eligible[0];
    for (let i = 0; i < eligible.length; i++) {
      r -= weights[i];
      if (r <= 0) { chosenConceptId = eligible[i]; break; }
    }
  }

  const pool = questionsByConcept(chosenConceptId);
  if (pool.length === 0) return null;
  const seen = new Set(progress.concepts[chosenConceptId].seenQuestionIds || []);
  let candidates = pool.filter(q => !seen.has(q.id) && !excludeIds.has(q.id));
  if (candidates.length === 0) candidates = pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function applyAttempt(progress, conceptId, outcome, difficulty, questionId) {
  // Returns new progress (immutable)
  const next = JSON.parse(JSON.stringify(progress));
  const c = next.concepts[conceptId];
  c.attempts += 1;
  c.lastSeen = Date.now();

  const delta = masteryPointsFor(outcome, difficulty);
  c.masteryScore = Math.max(0, Math.min(100, c.masteryScore + delta));

  if (outcome === "first_try") { c.firstTryCorrect += 1; c.streak += 1; next.totals.firstTryCorrect += 1; }
  else if (outcome === "eventual") { c.eventualCorrect += 1; }
  else { c.incorrect += 1; c.streak = 0; }

  // seen tracking: cap to current pool so we can cycle
  const poolSize = questionsByConcept(conceptId).length;
  if (!c.seenQuestionIds) c.seenQuestionIds = [];
  if (!c.seenQuestionIds.includes(questionId)) c.seenQuestionIds.push(questionId);
  if (c.seenQuestionIds.length >= poolSize) c.seenQuestionIds = [questionId]; // reset, but keep last

  next.totals.questionsAnswered += 1;
  next.history.unshift({ t: Date.now(), conceptId, questionId, outcome, difficulty });
  if (next.history.length > 50) next.history = next.history.slice(0, 50);
  return next;
}

// Numeric answer checker
function checkNumeric(userValue, answer, tolerance) {
  const num = parseFloat(userValue);
  if (isNaN(num)) return false;
  return Math.abs(num - answer) <= tolerance + 1e-9;
}

// ============================================================
// STORAGE
// ============================================================

const STORAGE_KEY = "apchem:progress:v1";

// Persistence uses the browser's localStorage API, which Electron's renderer
// process supports natively. Data is stored in Electron's user-data folder
// (on Windows: %APPDATA%/AP Chem Trainer/Local Storage/).
// These functions are `async` purely to preserve the original call sites; they
// resolve synchronously under the hood.

async function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    // Reconcile: if concepts have been added since last save, merge them in
    const base = defaultProgress();
    const merged = { ...base, ...parsed };
    merged.concepts = { ...base.concepts, ...(parsed.concepts || {}) };
    merged.totals = { ...base.totals, ...(parsed.totals || {}) };
    merged.history = parsed.history || [];
    return merged;
  } catch (e) {
    return defaultProgress();
  }
}

async function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    // silent fail — e.g. quota exceeded, corrupted storage
  }
}

async function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
}

// ============================================================
// COMPONENTS
// ============================================================

function BarFill({ value, color, bg = "rgba(255,255,255,0.06)", height = 6 }) {
  return (
    <div style={{ height, background: bg, borderRadius: 3, overflow: "hidden" }}>
      <div style={{
        width: `${Math.max(0, Math.min(100, value))}%`,
        height: "100%",
        background: color,
        transition: "width 400ms ease",
      }} />
    </div>
  );
}

function Tag({ children, color = "#14B8A6", bg }) {
  return (
    <span style={{
      display: "inline-block", padding: "2px 8px", borderRadius: 4,
      fontSize: 11, fontWeight: 600, letterSpacing: 0.8,
      color, background: bg || `${color}22`,
      textTransform: "uppercase", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    }}>{children}</span>
  );
}

function Card({ children, style, onClick, clickable }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 10,
        padding: 18,
        cursor: clickable ? "pointer" : "default",
        transition: "border-color 150ms, background 150ms",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (clickable) {
          e.currentTarget.style.borderColor = "rgba(20,184,166,0.5)";
          e.currentTarget.style.background = "rgba(20,184,166,0.05)";
        }
      }}
      onMouseLeave={(e) => {
        if (clickable) {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
          e.currentTarget.style.background = "rgba(255,255,255,0.03)";
        }
      }}
    >
      {children}
    </div>
  );
}

function Button({ children, onClick, variant = "primary", disabled, style }) {
  const base = {
    padding: "10px 18px",
    borderRadius: 6,
    border: "1px solid transparent",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "all 150ms",
    letterSpacing: 0.3,
  };
  const variants = {
    primary:   { background: "#14B8A6", color: "#0A1628", borderColor: "#14B8A6" },
    secondary: { background: "transparent", color: "#E2E8F0", borderColor: "rgba(255,255,255,0.2)" },
    amber:     { background: "#F59E0B", color: "#1A1505", borderColor: "#F59E0B" },
    danger:    { background: "transparent", color: "#EF4444", borderColor: "rgba(239,68,68,0.5)" },
    ghost:     { background: "transparent", color: "#94A3B8", borderColor: "transparent" },
  };
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

// ============================================================
// DASHBOARD
// ============================================================

function Dashboard({ progress, onStartPractice, onNavigate }) {
  const overall = overallMastery(progress);
  const overallLvl = masteryLevel(overall);
  const accuracy = progress.totals.questionsAnswered > 0
    ? (progress.totals.firstTryCorrect / progress.totals.questionsAnswered) * 100 : 0;

  // Weakest and strongest concepts (with at least one attempt)
  const attempted = conceptIds
    .filter(id => progress.concepts[id].attempts > 0)
    .sort((a, b) => progress.concepts[a].masteryScore - progress.concepts[b].masteryScore);
  const weakest = attempted.slice(0, 5);
  const strongest = [...attempted].reverse().slice(0, 5);

  const anyActivity = progress.totals.questionsAnswered > 0;

  return (
    <div>
      {/* Top stats strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        <Card>
          <div style={{ fontSize: 10, letterSpacing: 1.5, color: "#64748B", marginBottom: 4, fontFamily: "ui-monospace, monospace" }}>OVERALL MASTERY</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: overallLvl.color, fontFamily: "Georgia, serif" }}>
            {overall.toFixed(0)}<span style={{ fontSize: 16, opacity: 0.6 }}>%</span>
          </div>
          <div style={{ marginTop: 8 }}>
            <BarFill value={overall} color={overallLvl.color} />
          </div>
        </Card>
        <Card>
          <div style={{ fontSize: 10, letterSpacing: 1.5, color: "#64748B", marginBottom: 4, fontFamily: "ui-monospace, monospace" }}>FIRST-TRY ACCURACY</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#E2E8F0", fontFamily: "Georgia, serif" }}>
            {accuracy.toFixed(0)}<span style={{ fontSize: 16, opacity: 0.6 }}>%</span>
          </div>
          <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>
            {progress.totals.firstTryCorrect} correct of {progress.totals.questionsAnswered}
          </div>
        </Card>
        <Card>
          <div style={{ fontSize: 10, letterSpacing: 1.5, color: "#64748B", marginBottom: 4, fontFamily: "ui-monospace, monospace" }}>QUESTIONS ANSWERED</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#E2E8F0", fontFamily: "Georgia, serif" }}>
            {progress.totals.questionsAnswered}
          </div>
          <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>
            across {progress.totals.sessions} sessions
          </div>
        </Card>
        <Card>
          <div style={{ fontSize: 10, letterSpacing: 1.5, color: "#64748B", marginBottom: 4, fontFamily: "ui-monospace, monospace" }}>CONCEPTS MASTERED</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#10B981", fontFamily: "Georgia, serif" }}>
            {conceptIds.filter(id => progress.concepts[id].masteryScore >= 85).length}
            <span style={{ fontSize: 16, opacity: 0.5 }}> / {conceptIds.length}</span>
          </div>
          <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>mastery ≥ 85</div>
        </Card>
      </div>

      {/* Start practice CTA */}
      <Card style={{ marginBottom: 20, background: "linear-gradient(135deg, rgba(20,184,166,0.08), rgba(245,158,11,0.05))", borderColor: "rgba(20,184,166,0.3)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#E2E8F0", marginBottom: 4, fontFamily: "Georgia, serif" }}>
              {anyActivity ? "Ready to keep going?" : "Ready for your first session?"}
            </div>
            <div style={{ fontSize: 13, color: "#94A3B8" }}>
              {anyActivity
                ? "The trainer will prioritize weak concepts automatically. Miss one → get variants until it clicks."
                : "Questions are pulled from a pool of 70+ MCQ, numeric, and FRQ-style problems. Start mixed for a broad diagnostic."}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Button onClick={() => onStartPractice({ mode: "mixed" })} variant="primary">START MIXED</Button>
            {anyActivity && attempted.length > 0 && (
              <Button onClick={() => onStartPractice({ mode: "weak" })} variant="amber">TARGET WEAK AREAS</Button>
            )}
          </div>
        </div>
      </Card>

      {/* Unit heatmap grid */}
      <div style={{ marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#E2E8F0", letterSpacing: 0.5 }}>UNITS</div>
        <div style={{ fontSize: 11, color: "#64748B", fontFamily: "ui-monospace, monospace" }}>click any unit to practice</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
        {Object.entries(UNITS).map(([num, u]) => {
          const n = parseInt(num);
          const score = unitMastery(progress, n);
          const lvl = masteryLevel(score);
          const unitConcepts = conceptIds.filter(id => CONCEPTS[id].unit === n);
          const mastered = unitConcepts.filter(id => progress.concepts[id].masteryScore >= 85).length;
          return (
            <Card key={num} clickable onClick={() => onStartPractice({ mode: "unit", unitFilter: n })}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                <div style={{ fontSize: 11, color: "#64748B", letterSpacing: 1, fontFamily: "ui-monospace, monospace" }}>UNIT {n}</div>
                <Tag color={lvl.color}>{lvl.label}</Tag>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#E2E8F0", marginBottom: 2, lineHeight: 1.2 }}>
                {u.short}
              </div>
              <div style={{ fontSize: 11, color: "#64748B", marginBottom: 10, fontFamily: "ui-monospace, monospace" }}>
                {u.weight} of exam
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <div style={{ flex: 1 }}><BarFill value={score} color={lvl.color} /></div>
                <div style={{ fontSize: 12, color: lvl.color, fontWeight: 700, fontFamily: "ui-monospace, monospace", minWidth: 32, textAlign: "right" }}>
                  {score.toFixed(0)}
                </div>
              </div>
              <div style={{ fontSize: 11, color: "#64748B" }}>
                {mastered} / {unitConcepts.length} concepts mastered
              </div>
            </Card>
          );
        })}
      </div>

      {/* Weak / Strong columns */}
      {anyActivity && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Card>
            <div style={{ fontSize: 11, color: "#EF4444", fontWeight: 700, letterSpacing: 1.2, marginBottom: 10, fontFamily: "ui-monospace, monospace" }}>
              ⚠ WEAKEST CONCEPTS
            </div>
            {weakest.length === 0 ? (
              <div style={{ fontSize: 13, color: "#64748B" }}>No attempts yet.</div>
            ) : weakest.map(id => {
              const c = CONCEPTS[id];
              const p = progress.concepts[id];
              const lvl = masteryLevel(p.masteryScore);
              return (
                <div key={id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 13, color: "#E2E8F0" }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: lvl.color, fontFamily: "ui-monospace, monospace", fontWeight: 600 }}>
                      {p.masteryScore.toFixed(0)}
                    </span>
                  </div>
                  <BarFill value={p.masteryScore} color={lvl.color} height={4} />
                  <div style={{ fontSize: 11, color: "#64748B", marginTop: 2, fontFamily: "ui-monospace, monospace" }}>
                    Unit {c.unit} · {p.firstTryCorrect}/{p.attempts} first-try correct
                  </div>
                </div>
              );
            })}
          </Card>
          <Card>
            <div style={{ fontSize: 11, color: "#10B981", fontWeight: 700, letterSpacing: 1.2, marginBottom: 10, fontFamily: "ui-monospace, monospace" }}>
              ✓ STRONGEST CONCEPTS
            </div>
            {strongest.length === 0 ? (
              <div style={{ fontSize: 13, color: "#64748B" }}>No attempts yet.</div>
            ) : strongest.map(id => {
              const c = CONCEPTS[id];
              const p = progress.concepts[id];
              const lvl = masteryLevel(p.masteryScore);
              return (
                <div key={id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 13, color: "#E2E8F0" }}>{c.name}</span>
                    <span style={{ fontSize: 12, color: lvl.color, fontFamily: "ui-monospace, monospace", fontWeight: 600 }}>
                      {p.masteryScore.toFixed(0)}
                    </span>
                  </div>
                  <BarFill value={p.masteryScore} color={lvl.color} height={4} />
                  <div style={{ fontSize: 11, color: "#64748B", marginTop: 2, fontFamily: "ui-monospace, monospace" }}>
                    Unit {c.unit} · streak: {p.streak}
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PRACTICE VIEW
// ============================================================

function AnswerMCQ({ choices, onSubmit, disabled, selected, setSelected, correctIndex, feedback }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {choices.map((choice, i) => {
        const isSelected = selected === i;
        const isCorrect = feedback && i === correctIndex;
        const isWrongChoice = feedback === "incorrect" && isSelected && i !== correctIndex;
        let borderColor = "rgba(255,255,255,0.12)";
        let background = "rgba(255,255,255,0.03)";
        let textColor = "#E2E8F0";
        if (feedback) {
          if (isCorrect) { borderColor = "#10B981"; background = "rgba(16,185,129,0.1)"; textColor = "#10B981"; }
          else if (isWrongChoice) { borderColor = "#EF4444"; background = "rgba(239,68,68,0.1)"; textColor = "#EF4444"; }
        } else if (isSelected) {
          borderColor = "#14B8A6"; background = "rgba(20,184,166,0.08)";
        }
        return (
          <button
            key={i}
            onClick={() => !disabled && setSelected(i)}
            disabled={disabled}
            style={{
              textAlign: "left", padding: "12px 14px", borderRadius: 6,
              border: `1px solid ${borderColor}`, background, color: textColor,
              cursor: disabled ? "default" : "pointer",
              fontSize: 14, lineHeight: 1.45, display: "flex", gap: 12,
              fontFamily: "inherit", transition: "all 120ms",
            }}
          >
            <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700, opacity: 0.8, minWidth: 16 }}>
              {String.fromCharCode(65 + i)}
            </span>
            <span style={{ flex: 1, whiteSpace: "pre-wrap" }}>{choice}</span>
          </button>
        );
      })}
    </div>
  );
}

function AnswerNumeric({ value, setValue, disabled, unitLabel, feedback }) {
  const borderColor = feedback === "correct" ? "#10B981" :
                      feedback === "incorrect" ? "#EF4444" :
                      "rgba(255,255,255,0.12)";
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <input
        type="text" inputMode="decimal" autoFocus
        value={value} disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter your answer"
        style={{
          flex: 1, padding: "12px 14px", borderRadius: 6,
          border: `1px solid ${borderColor}`, background: "rgba(255,255,255,0.04)",
          color: "#E2E8F0", fontSize: 16, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          outline: "none",
        }}
      />
      {unitLabel && (
        <div style={{ color: "#94A3B8", fontSize: 14, fontFamily: "ui-monospace, monospace", minWidth: "fit-content" }}>
          {unitLabel}
        </div>
      )}
    </div>
  );
}

function SingleQuestionView({ question, onAnswer, feedback, submittedValue }) {
  const [mcqIdx, setMcqIdx] = useState(null);
  const [numVal, setNumVal] = useState("");

  useEffect(() => { setMcqIdx(null); setNumVal(""); }, [question.id]);

  const hasSubmitted = feedback !== null;

  const submit = () => {
    if (question.type === "mcq") {
      if (mcqIdx === null) return;
      const correct = mcqIdx === question.correct;
      onAnswer({ correct, submittedValue: mcqIdx });
    } else if (question.type === "numeric") {
      if (numVal.trim() === "") return;
      const correct = checkNumeric(numVal, question.answer, question.tolerance);
      onAnswer({ correct, submittedValue: numVal });
    }
  };

  const canSubmit = (question.type === "mcq" && mcqIdx !== null) ||
                    (question.type === "numeric" && numVal.trim() !== "");

  // For feedback-mode rerender, use submittedValue if provided
  const displayMcqIdx = hasSubmitted && submittedValue !== undefined ? submittedValue : mcqIdx;
  const displayNumVal = hasSubmitted && submittedValue !== undefined ? submittedValue : numVal;

  return (
    <div>
      <div style={{ whiteSpace: "pre-wrap", fontSize: 15, lineHeight: 1.6, color: "#E2E8F0", marginBottom: 18 }}>
        {question.prompt}
      </div>
      {question.type === "mcq" && (
        <AnswerMCQ choices={question.choices} selected={displayMcqIdx} setSelected={setMcqIdx}
                   disabled={hasSubmitted} correctIndex={question.correct} feedback={feedback} />
      )}
      {question.type === "numeric" && (
        <AnswerNumeric value={displayNumVal} setValue={setNumVal} disabled={hasSubmitted}
                       unitLabel={question.unitLabel} feedback={feedback} />
      )}
      {!hasSubmitted && (
        <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
          <Button onClick={submit} disabled={!canSubmit}>SUBMIT ANSWER</Button>
        </div>
      )}
    </div>
  );
}

function FRQPartView({ part, onAnswer, feedback, submittedValue }) {
  const [mcqIdx, setMcqIdx] = useState(null);
  const [numVal, setNumVal] = useState("");

  useEffect(() => { setMcqIdx(null); setNumVal(""); }, [part.id]);

  const hasSubmitted = feedback !== null;
  const submit = () => {
    if (part.type === "mcq") {
      if (mcqIdx === null) return;
      const correct = mcqIdx === part.correct;
      onAnswer({ correct, submittedValue: mcqIdx });
    } else if (part.type === "numeric") {
      if (numVal.trim() === "") return;
      const correct = checkNumeric(numVal, part.answer, part.tolerance);
      onAnswer({ correct, submittedValue: numVal });
    }
  };
  const canSubmit = (part.type === "mcq" && mcqIdx !== null) ||
                    (part.type === "numeric" && numVal.trim() !== "");
  const displayMcqIdx = hasSubmitted && submittedValue !== undefined ? submittedValue : mcqIdx;
  const displayNumVal = hasSubmitted && submittedValue !== undefined ? submittedValue : numVal;

  return (
    <div>
      <div style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.55, color: "#E2E8F0", marginBottom: 14 }}>
        {part.prompt}
      </div>
      {part.type === "mcq" && (
        <AnswerMCQ choices={part.choices} selected={displayMcqIdx} setSelected={setMcqIdx}
                   disabled={hasSubmitted} correctIndex={part.correct} feedback={feedback} />
      )}
      {part.type === "numeric" && (
        <AnswerNumeric value={displayNumVal} setValue={setNumVal} disabled={hasSubmitted}
                       unitLabel={part.unitLabel} feedback={feedback} />
      )}
      {!hasSubmitted && (
        <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
          <Button onClick={submit} disabled={!canSubmit} variant="secondary">SUBMIT PART {part.id.toUpperCase()}</Button>
        </div>
      )}
    </div>
  );
}

function FRQView({ question, onComplete }) {
  // Walk through parts sequentially. Track per-part result.
  const [currentIdx, setCurrentIdx] = useState(0);
  const [results, setResults] = useState({}); // partId → { correct, submittedValue }
  const [feedback, setFeedback] = useState(null); // current part's feedback

  useEffect(() => {
    // Reset state when question changes (new FRQ started)
    setCurrentIdx(0);
    setResults({});
    setFeedback(null);
  }, [question.id]);

  const part = question.parts[currentIdx];
  const isLastPart = currentIdx === question.parts.length - 1;

  const handlePartAnswer = ({ correct, submittedValue }) => {
    setResults(r => ({ ...r, [part.id]: { correct, submittedValue } }));
    setFeedback(correct ? "correct" : "incorrect");
  };

  const next = () => {
    if (isLastPart) {
      // Tally: FRQ is correct overall if MAJORITY of parts correct (3/4 on a 3-part, etc.)
      const partsCorrect = Object.values(results).filter(r => r.correct).length
                         + (feedback === "correct" ? 0 : 0); // results already has latest via handlePartAnswer
      // But wait — results is stale due to closure. Let's compute with the freshest state.
      const allResults = { ...results };
      // `feedback` indicates whether the CURRENT part was answered correctly — but results already reflects it,
      // since setResults was called with the value inside handlePartAnswer. Still, this closure runs after the
      // react re-render cycle due to onClick, so `results` should be current.
      const totalCorrect = Object.values(allResults).filter(r => r.correct).length;
      const total = question.parts.length;
      // First-try qualifies if strictly all parts correct
      const firstTry = totalCorrect === total;
      onComplete({ correct: firstTry, partsScore: `${totalCorrect}/${total}` });
    } else {
      setCurrentIdx(i => i + 1);
      setFeedback(null);
    }
  };

  const partResult = results[part.id];
  const currentFeedback = partResult ? (partResult.correct ? "correct" : "incorrect") : null;

  return (
    <div>
      {/* FRQ header */}
      <div style={{ padding: "10px 14px", background: "rgba(245,158,11,0.08)", borderLeft: "3px solid #F59E0B", borderRadius: 4, marginBottom: 16 }}>
        <div style={{ fontSize: 10, color: "#F59E0B", letterSpacing: 1.5, fontWeight: 700, fontFamily: "ui-monospace, monospace", marginBottom: 6 }}>
          FRQ-STYLE PROBLEM · PART {currentIdx + 1} OF {question.parts.length}
        </div>
        <div style={{ fontSize: 13, color: "#CBD5E1", whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
          {question.prompt}
        </div>
      </div>

      {/* Parts progress dots */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {question.parts.map((p, i) => {
          const r = results[p.id];
          const bg = r ? (r.correct ? "#10B981" : "#EF4444") :
                     i === currentIdx ? "#F59E0B" : "rgba(255,255,255,0.15)";
          return <div key={p.id} style={{ flex: 1, height: 4, background: bg, borderRadius: 2 }} />;
        })}
      </div>

      <FRQPartView
        part={part}
        onAnswer={handlePartAnswer}
        feedback={currentFeedback}
        submittedValue={partResult?.submittedValue}
      />

      {currentFeedback && (
        <div style={{
          marginTop: 16, padding: 14, borderRadius: 6,
          background: currentFeedback === "correct" ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
          borderLeft: `3px solid ${currentFeedback === "correct" ? "#10B981" : "#EF4444"}`,
        }}>
          <div style={{ fontSize: 11, color: currentFeedback === "correct" ? "#10B981" : "#EF4444",
                        letterSpacing: 1.2, fontWeight: 700, marginBottom: 6, fontFamily: "ui-monospace, monospace" }}>
            {currentFeedback === "correct" ? "✓ CORRECT" : "✗ INCORRECT"}
          </div>
          <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.55 }}>{part.explanation}</div>
          <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
            <Button onClick={next} variant={isLastPart ? "primary" : "secondary"}>
              {isLastPart ? "FINISH PROBLEM" : "CONTINUE TO NEXT PART →"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Practice({ mode, unitFilter, progress, setProgress, onExit }) {
  const [question, setQuestion] = useState(null);
  const [feedback, setFeedback] = useState(null);     // 'correct' | 'incorrect' | null
  const [submittedValue, setSubmittedValue] = useState(undefined);
  const [lockedConceptId, setLockedConceptId] = useState(null);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0, conceptsWorked: new Set() });
  const [wasLocked, setWasLocked] = useState(false); // tracks whether this attempt counts as "eventual"
  const [shownIds, setShownIds] = useState(new Set());

  // Load first question
  useEffect(() => {
    const q = pickNextQuestion(progress, { mode, unitFilter, lockedConceptId: null, excludeIds: shownIds });
    setQuestion(q);
    if (q) setShownIds(new Set([q.id]));
    // Count session
    setProgress(p => ({ ...p, totals: { ...p.totals, sessions: p.totals.sessions + 1, lastSession: Date.now() }}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswer = ({ correct, submittedValue: sv }) => {
    setSubmittedValue(sv);
    setFeedback(correct ? "correct" : "incorrect");

    // Compute outcome
    let outcome;
    if (correct) {
      outcome = wasLocked ? "eventual" : "first_try";
    } else {
      outcome = "wrong";
    }

    // Update progress
    const next = applyAttempt(progress, question.conceptId, outcome, question.difficulty, question.id);
    setProgress(next);

    // Session stats
    setSessionStats(s => ({
      correct: s.correct + (outcome === "first_try" ? 1 : 0),
      total: s.total + 1,
      conceptsWorked: new Set([...s.conceptsWorked, question.conceptId]),
    }));

    // Decide lock behavior
    if (!correct) {
      // Lock to this concept
      setLockedConceptId(question.conceptId);
      setWasLocked(true);
    } else {
      // Correct: clear lock and "wasLocked" flag
      setLockedConceptId(null);
      setWasLocked(false);
    }
  };

  const handleFRQComplete = ({ correct, partsScore }) => {
    const outcome = correct ? "first_try" : "wrong";
    const next = applyAttempt(progress, question.conceptId, outcome, question.difficulty, question.id);
    setProgress(next);
    setSessionStats(s => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
      conceptsWorked: new Set([...s.conceptsWorked, question.conceptId]),
    }));
    setFeedback(correct ? "frq_correct" : "frq_incorrect");
    setSubmittedValue(partsScore);
    if (!correct) { setLockedConceptId(question.conceptId); setWasLocked(true); }
    else { setLockedConceptId(null); setWasLocked(false); }
  };

  const loadNext = (fromSameConcept = false) => {
    const q = pickNextQuestion(progress, {
      mode, unitFilter,
      lockedConceptId: fromSameConcept ? lockedConceptId :
          null,
      excludeIds: shownIds
    });
    setQuestion(q);
    if (q) setShownIds(prev => new Set([...prev, q.id]));
    setFeedback(null);
    setSubmittedValue(undefined);
  };

  if (!question) return <div style={{ color: "#94A3B8", padding: 40, textAlign: "center" }}>Loading…</div>;

  const concept = CONCEPTS[question.conceptId];
  const modeLabel = {
    mixed: "MIXED PRACTICE",
    unit: `UNIT ${unitFilter}`,
    weak: "WEAK-AREA FOCUS",
    random: "RANDOM VARIETY",
  }[mode];

  // Session accuracy
  const sessAcc = sessionStats.total > 0 ? (sessionStats.correct / sessionStats.total) * 100 : 0;

  return (
    <div>
      {/* Session header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <Tag color="#F59E0B">{modeLabel}</Tag>
          <div style={{ fontSize: 12, color: "#94A3B8", fontFamily: "ui-monospace, monospace" }}>
            Session: <span style={{ color: "#14B8A6" }}>{sessionStats.correct}</span> / {sessionStats.total}
            {" · "}
            <span style={{ color: sessAcc >= 70 ? "#10B981" : sessAcc >= 40 ? "#F59E0B" : "#EF4444" }}>
              {sessAcc.toFixed(0)}%
            </span>
          </div>
          {lockedConceptId && (
            <Tag color="#EF4444">🎯 LOCKED ON CONCEPT — WORK UNTIL CORRECT</Tag>
          )}
        </div>
        <Button onClick={onExit} variant="ghost">← end session</Button>
      </div>

      {/* Concept badge above question */}
      <div style={{ marginBottom: 14, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <Tag color="#14B8A6">UNIT {concept.unit}</Tag>
        <div style={{ fontSize: 13, color: "#CBD5E1", fontWeight: 600 }}>{concept.name}</div>
        <Tag color="#94A3B8" bg="rgba(148,163,184,0.08)">
          {question.type === "frq" ? "MULTI-PART FRQ" : question.type.toUpperCase()}
          {" · DIFFICULTY "}{"•".repeat(question.difficulty)}
        </Tag>
      </div>

      {/* Question card */}
      <Card>
        {question.type === "frq" ? (
          <FRQView question={question} onComplete={handleFRQComplete} />
        ) : (
          <>
            <SingleQuestionView
              question={question}
              onAnswer={handleAnswer}
              feedback={feedback === "correct" || feedback === "incorrect" ? feedback : null}
              submittedValue={submittedValue}
            />
            {feedback && (
              <div style={{
                marginTop: 16, padding: 14, borderRadius: 6,
                background: feedback === "correct" ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
                borderLeft: `3px solid ${feedback === "correct" ? "#10B981" : "#EF4444"}`,
              }}>
                <div style={{ fontSize: 11, color: feedback === "correct" ? "#10B981" : "#EF4444",
                              letterSpacing: 1.2, fontWeight: 700, marginBottom: 6, fontFamily: "ui-monospace, monospace" }}>
                  {feedback === "correct" ? (wasLocked ? "✓ GOT IT! Mastery +5" : "✓ CORRECT — FIRST TRY!") : "✗ INCORRECT"}
                </div>
                <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
                  {question.explanation}
                </div>
              </div>
            )}
          </>
        )}

        {/* Post-FRQ feedback block */}
        {(feedback === "frq_correct" || feedback === "frq_incorrect") && (
          <div style={{
            marginTop: 16, padding: 14, borderRadius: 6,
            background: feedback === "frq_correct" ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
            borderLeft: `3px solid ${feedback === "frq_correct" ? "#10B981" : "#EF4444"}`,
          }}>
            <div style={{ fontSize: 11, color: feedback === "frq_correct" ? "#10B981" : "#EF4444",
                          letterSpacing: 1.2, fontWeight: 700, marginBottom: 6, fontFamily: "ui-monospace, monospace" }}>
              {feedback === "frq_correct" ? "✓ ALL PARTS CORRECT" : `✗ FRQ SCORE: ${submittedValue}`}
            </div>
            <div style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.55 }}>{question.explanation}</div>
          </div>
        )}

        {/* Next-question controls */}
        {(feedback === "correct" || feedback === "incorrect" || feedback === "frq_correct" || feedback === "frq_incorrect") && (
          <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div style={{ fontSize: 11, color: "#64748B", fontFamily: "ui-monospace, monospace" }}>
              {feedback === "incorrect" || feedback === "frq_incorrect"
                ? "→ next question will be a variant of the same concept"
                : lockedConceptId
                  ? "→ concept unlocked, back to regular rotation"
                  : ""}
            </div>
            <Button
              onClick={() => loadNext(feedback === "incorrect" || feedback === "frq_incorrect")}
              variant="primary"
            >
              {feedback === "incorrect" || feedback === "frq_incorrect" ? "TRY SIMILAR PROBLEM →" : "NEXT QUESTION →"}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}

// ============================================================
// MASTERY / REVIEW VIEW
// ============================================================

function MasteryView({ progress, onStartPractice }) {
  const [expandedUnit, setExpandedUnit] = useState(null);

  return (
    <div>
      <div style={{ fontSize: 13, color: "#94A3B8", marginBottom: 16, lineHeight: 1.5 }}>
        Click any unit to see per-concept mastery. Mastery score rises by 15–25 on first-try-correct
        (larger for harder problems), rises by 5 after working through variants, and drops by 10 on incorrect.
      </div>

      {Object.entries(UNITS).map(([num, u]) => {
        const n = parseInt(num);
        const score = unitMastery(progress, n);
        const lvl = masteryLevel(score);
        const unitConcepts = conceptIds.filter(id => CONCEPTS[id].unit === n);
        const isOpen = expandedUnit === n;
        return (
          <Card key={num} style={{ marginBottom: 10 }}>
            <div
              onClick={() => setExpandedUnit(isOpen ? null : n)}
              style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 14 }}
            >
              <div style={{ fontSize: 18, fontFamily: "Georgia, serif", fontWeight: 700, color: lvl.color, minWidth: 42 }}>
                {score.toFixed(0)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: "#64748B", letterSpacing: 1, fontFamily: "ui-monospace, monospace" }}>UNIT {n}</span>
                  <span style={{ fontSize: 15, color: "#E2E8F0", fontWeight: 600 }}>{u.name}</span>
                  <Tag color={lvl.color}>{lvl.label}</Tag>
                </div>
                <BarFill value={score} color={lvl.color} />
              </div>
              <div style={{ color: "#64748B", fontSize: 18 }}>{isOpen ? "▾" : "▸"}</div>
            </div>

            {isOpen && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                {unitConcepts.map(cid => {
                  const c = CONCEPTS[cid];
                  const p = progress.concepts[cid];
                  const lvl2 = masteryLevel(p.masteryScore);
                  return (
                    <div key={cid} style={{
                      display: "grid", gridTemplateColumns: "1fr auto auto", alignItems: "center",
                      gap: 12, padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
                    }}>
                      <div>
                        <div style={{ fontSize: 13, color: "#E2E8F0", marginBottom: 3 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: "#64748B", fontFamily: "ui-monospace, monospace" }}>
                          {p.attempts > 0
                            ? `${p.firstTryCorrect}/${p.attempts} first-try · ${questionsByConcept(cid).length} variants in pool`
                            : `no attempts · ${questionsByConcept(cid).length} variants in pool`}
                        </div>
                      </div>
                      <div style={{ minWidth: 120 }}>
                        <BarFill value={p.masteryScore} color={lvl2.color} height={5} />
                        <div style={{ textAlign: "right", fontSize: 11, color: lvl2.color, fontFamily: "ui-monospace, monospace", marginTop: 2 }}>
                          {p.masteryScore.toFixed(0)} · {lvl2.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div style={{ marginTop: 14, textAlign: "right" }}>
                  <Button onClick={() => onStartPractice({ mode: "unit", unitFilter: n })}>
                    PRACTICE UNIT {n} →
                  </Button>
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [progress, setProgress] = useState(null);
  const [view, setView] = useState("dashboard"); // dashboard | practice | mastery
  const [practiceConfig, setPracticeConfig] = useState(null);
  const [showReset, setShowReset] = useState(false);
  const [showRef, setShowRef] = useState(false);
  const [showCalc, setShowCalc] = useState(false);

  // Load progress once
  useEffect(() => {
    loadProgress().then(p => setProgress(p));
  }, []);

  // Save on any change
  useEffect(() => {
    if (progress) saveProgress(progress);
  }, [progress]);

  // Keyboard shortcut: press "R" to toggle the reference panel (ignored while typing).
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "r" || e.key === "R") {
        setShowRef(v => !v);
      }
      if (e.key === "c" || e.key === "C") {
        setShowCalc(v => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const startPractice = (cfg) => {
    setPracticeConfig(cfg);
    setView("practice");
  };

  const exitPractice = () => {
    setPracticeConfig(null);
    setView("dashboard");
  };

  const resetAll = async () => {
    await clearProgress();
    setProgress(defaultProgress());
    setShowReset(false);
  };

  if (!progress) {
    return (
      <div style={{ background: "#0A1628", minHeight: "100vh", color: "#E2E8F0",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif' }}>
        <div style={{ color: "#94A3B8", fontSize: 14, fontFamily: "ui-monospace, monospace" }}>
          loading…
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: "#0A1628",
      minHeight: "100vh",
      color: "#E2E8F0",
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
      // subtle grid pattern in background
      backgroundImage:
        "radial-gradient(circle at 20% 0%, rgba(20,184,166,0.04) 0%, transparent 50%), " +
        "radial-gradient(circle at 80% 100%, rgba(245,158,11,0.03) 0%, transparent 50%)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 20px 60px" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                      marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div>
            <div style={{ fontSize: 10, color: "#F59E0B", letterSpacing: 2.5, fontFamily: "ui-monospace, monospace", fontWeight: 700, marginBottom: 4 }}>
              ADAPTIVE TRAINER
            </div>
            <div style={{ fontSize: 22, fontFamily: "Georgia, serif", fontWeight: 700, color: "#E2E8F0", letterSpacing: 0.5 }}>
              AP Chemistry <span style={{ color: "#14B8A6" }}>·</span> Mastery Mode
            </div>
          </div>

          {/* Nav */}
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.03)", padding: 4, borderRadius: 6, border: "1px solid rgba(255,255,255,0.06)" }}>
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "mastery", label: "Mastery" },
            ].map(tab => (
              <button key={tab.id}
                onClick={() => { setView(tab.id); setPracticeConfig(null); }}
                style={{
                  padding: "6px 14px", borderRadius: 4, border: "none",
                  background: view === tab.id ? "#14B8A6" : "transparent",
                  color: view === tab.id ? "#0A1628" : "#94A3B8",
                  fontWeight: 600, cursor: "pointer", fontSize: 12,
                  letterSpacing: 0.5, fontFamily: "inherit",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {view === "dashboard" && (
          <Dashboard
            progress={progress}
            onStartPractice={startPractice}
            onNavigate={setView}
          />
        )}

        {view === "mastery" && (
          <MasteryView progress={progress} onStartPractice={startPractice} />
        )}

        {view === "practice" && practiceConfig && (
          <Practice
            mode={practiceConfig.mode}
            unitFilter={practiceConfig.unitFilter}
            progress={progress}
            setProgress={setProgress}
            onExit={exitPractice}
          />
        )}

        {/* Footer: reset + info */}
        <div style={{ marginTop: 50, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.05)",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      flexWrap: "wrap", gap: 12 }}>
          <div style={{ fontSize: 10, color: "#475569", fontFamily: "ui-monospace, monospace", letterSpacing: 0.5 }}>
            {QUESTIONS.length} QUESTIONS · {conceptIds.length} CONCEPTS · 9 UNITS · ALIGNED TO AP CED
          </div>
          <div>
            {!showReset ? (
              <Button onClick={() => setShowReset(true)} variant="ghost">
                reset progress
              </Button>
            ) : (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#EF4444" }}>Erase everything?</span>
                <Button onClick={resetAll} variant="danger">yes, erase</Button>
                <Button onClick={() => setShowReset(false)} variant="ghost">cancel</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating reference (periodic table + equation sheet) — press R to toggle */}
      <ReferenceButton onClick={() => setShowRef(true)} />
      <ReferenceModal open={showRef} onClose={() => setShowRef(false)} />
      // meow
      <CalculatorButton onClick={() => setShowCalc(true)} />
      <CalculatorModal open={showCalc} onClose={() => setShowCalc(false)} />
    </div>
  );
}
