const chemistryData = {
    anions: [
        { id: "CO3", name: "Carbonate", formula: "CO₃²⁻", group: "dil_H2SO4" },
        { id: "S", name: "Sulphide", formula: "S²⁻", group: "dil_H2SO4" },
        { id: "SO3", name: "Sulphite", formula: "SO₃²⁻", group: "dil_H2SO4" },
        { id: "NO2", name: "Nitrite", formula: "NO₂⁻", group: "dil_H2SO4" },
        { id: "Cl", name: "Chloride", formula: "Cl⁻", group: "conc_H2SO4" },
        { id: "Br", name: "Bromide", formula: "Br⁻", group: "conc_H2SO4" },
        { id: "NO3", name: "Nitrate", formula: "NO₃⁻", group: "conc_H2SO4" },
        { id: "I", name: "Iodide", formula: "I⁻", group: "conc_H2SO4" },
        { id: "CH3COO", name: "Acetate", formula: "CH₃COO⁻", group: "conc_H2SO4" },
        { id: "SO4", name: "Sulphate", formula: "SO₄²⁻", group: "BaCl2" }
    ],
    cations: [
        { id: "NH4", name: "Ammonium", formula: "NH₄⁺", group: 0 },
        { id: "Pb", name: "Lead(II)", formula: "Pb²⁺", group: 1 },
        { id: "Cu", name: "Copper(II)", formula: "Cu²⁺", group: 2 },
        { id: "Fe", name: "Iron(III)", formula: "Fe³⁺", group: 3 },
        { id: "Al", name: "Aluminium", formula: "Al³⁺", group: 3 },
        { id: "Zn", name: "Zinc", formula: "Zn²⁺", group: 4 },
        { id: "Mn", name: "Manganese(II)", formula: "Mn²⁺", group: 4 },
        { id: "Co", name: "Cobalt(II)", formula: "Co²⁺", group: 4 },
        { id: "Ni", name: "Nickel(II)", formula: "Ni²⁺", group: 4 },
        { id: "Ba", name: "Barium", formula: "Ba²⁺", group: 5 },
        { id: "Sr", name: "Strontium", formula: "Sr²⁺", group: 5 },
        { id: "Ca", name: "Calcium", formula: "Ca²⁺", group: 5 },
        { id: "Mg", name: "Magnesium", formula: "Mg²⁺", group: 6 }
    ],
    reagents: [
        { id: "dil_H2SO4", name: "Dil. H₂SO₄", type: "liquid", color: "transparent" },
        { id: "conc_H2SO4", name: "Conc. H₂SO₄", type: "liquid", color: "transparent" },
        { id: "NaOH", name: "NaOH (aq)", type: "liquid", color: "transparent" },
        { id: "BaCl2", name: "BaCl₂ (aq)", type: "liquid", color: "transparent" },
        { id: "dil_HCl", name: "Dil. HCl", type: "liquid", color: "transparent" },
        { id: "H2S", name: "H₂S Gas", type: "gas", color: "transparent" },
        { id: "NH4OH", name: "NH₄OH", type: "liquid", color: "transparent" },
        { id: "NH4Cl", name: "NH₄Cl (Solid)", type: "solid", color: "white" },
        { id: "NH4_2CO3", name: "(NH₄)₂CO₃", type: "liquid", color: "transparent" },
        { id: "K2CrO4", name: "K₂CrO₄", type: "liquid", color: "yellow" },
        { id: "NH4_2SO4", name: "(NH₄)₂SO₄", type: "liquid", color: "transparent" },
        { id: "NH4_2C2O4", name: "(NH₄)₂C₂O₄", type: "liquid", color: "transparent" },
        { id: "Na2HPO4", name: "Na₂HPO₄", type: "liquid", color: "transparent" },
        { id: "ethanol", name: "Ethanol", type: "liquid", color: "transparent" },
        { id: "water_cold", name: "Cold Water (OS)", type: "liquid", color: "transparent" },
        { id: "water_hot", name: "Hot Water", type: "liquid", color: "transparent" },
        { id: "heat", name: "Heat (Bunsen)", type: "action", color: "orange" }
    ],
    reactions: {
        anions: {
            CO3: { 
                dil_H2SO4: { message: "Colourless gas with brisk effervescence (CO₂)", effect: "bubbles", color: "transparent" }
            },
            S: {
                dil_H2SO4: { message: "Rotten egg smell gas (H₂S)", effect: "fumes", color: "transparent" }
            },
            SO3: {
                dil_H2SO4: { message: "Suffocating gas with burning smell (SO₂)", effect: "fumes", color: "transparent" }
            },
            NO2: {
                dil_H2SO4: { message: "Light brown gas with pungent odour (NO₂)", effect: "fumes", color: "rgba(139, 69, 19, 0.4)" }
            },
            Cl: {
                conc_H2SO4: { message: "Colourless gas with pungent odour (HCl)", effect: "fumes", color: "transparent" }
            },
            Br: {
                conc_H2SO4: { message: "Reddish brown gas (Br₂)", effect: "fumes", color: "rgba(165, 42, 42, 0.6)" }
            },
            NO3: {
                conc_H2SO4: { message: "Reddish brown gas on heating with copper turnings (NO₂)", effect: "fumes", color: "rgba(165, 42, 42, 0.6)" }
            },
            I: {
                conc_H2SO4: { message: "Violet gas (I₂)", effect: "fumes", color: "rgba(138, 43, 226, 0.6)" }
            },
            CH3COO: {
                conc_H2SO4: { message: "Vinegar-like odour gas", effect: "fumes", color: "transparent" }
            },
            SO4: {
                BaCl2: { message: "White precipitate (BaSO₄)", effect: "precipitate", color: "white" }
            }
        },
        cations: {
            NH4: {
                heat: { message: "Pungent choking smell (Ammonia)", effect: "fumes", color: "transparent", require: ["NaOH"] }
            },
            Pb: {
                dil_HCl: { message: "White precipitate (PbCl₂)", effect: "precipitate", color: "white", require: ["water_cold"] }
            },
            Cu: {
                H2S: { message: "Black precipitate (CuS)", effect: "precipitate", color: "#111", require: ["dil_HCl"] }
            },
            Fe: {
                NH4OH: { message: "Reddish brown gelatinous precipitate (Fe(OH)₃)", effect: "precipitate", color: "#8b4513", require: ["NH4Cl"] }
            },
            Al: {
                NH4OH: { message: "White gelatinous precipitate (Al(OH)₃)", effect: "precipitate", color: "rgba(255,255,255,0.7)", require: ["NH4Cl"] }
            },
            Zn: {
                H2S: { message: "Dirty white precipitate (ZnS)", effect: "precipitate", color: "#f5f5dc" }
            },
            Mn: {
                H2S: { message: "Buff coloured precipitate (MnS)", effect: "precipitate", color: "#f0dc82" }
            },
            Ba: {
                NH4_2CO3: { message: "White precipitate (BaCO₃)", effect: "precipitate", color: "white", require: ["NH4OH"] },
                K2CrO4: { message: "Yellow precipitate (BaCrO₄)", effect: "precipitate", color: "yellow" }
            },
            Sr: {
                NH4_2CO3: { message: "White precipitate (SrCO₃)", effect: "precipitate", color: "white", require: ["NH4OH"] },
                NH4_2SO4: { message: "White precipitate (SrSO₄)", effect: "precipitate", color: "white" }
            },
            Ca: {
                NH4_2CO3: { message: "White precipitate (CaCO₃)", effect: "precipitate", color: "white", require: ["NH4OH"] },
                NH4_2C2O4: { message: "White precipitate (CaC₂O₄)", effect: "precipitate", color: "white" }
            },
            Mg: {
                Na2HPO4: { message: "Crystalline white precipitate", effect: "precipitate", color: "white", require: ["NH4OH"] }
            }
        }
    }
};
