export enum FACTION {
    arborec = "The Arborec",
    argent = "The Argent Flight - BREAKTHROUGH NOT REVEALED",
    creuss = "The Ghosts of Creuss",
    empyrean = "The Empyrean - BREAKTHROUGH NOT REVEALED",
    hacan = "The Emirates of Hacan - BREAKTHROUGH NOT REVEALED",
    jolnar = "The Universities of Jol-Nar - BREAKTHROUGH NOT REVEALED",
    keleres = "The Council Keleres - BREAKTHROUGH NOT REVEALED",
    l1z1x = "The L1z1x Mindnet",
    letnev = "The Barony of Letnev",
    mahact = "The Mahact Gene-Sorcerers - BREAKTHROUGH NOT REVEALED",
    mentak = "The Mentak Coalition - BREAKTHROUGH NOT REVEALED",
    muaat = "The Embers of Muaat",
    naalu = "The Naalu Collective - BREAKTHROUGH NOT REVEALED",
    naazrokha = "The Naaz-Rokha Alliance - BREAKTHROUGH NOT REVEALED",
    nekro = "The Nekro Virus - BREAKTHROUGH NOT REVEALED",
    nomad = "The Nomad - BREAKTHROUGH NOT REVEALED",
    norr = "Sardakk N'orr",
    ralnel = "Ral Nel Consortium - Starting Tech Unknown",
    saar = "The Clan of Saar - BREAKTHROUGH NOT REVEALED",
    sol = "The Federation of Sol",
    ul = "The Titans of Ul - BREAKTHROUGH NOT REVEALED",
    vuilraith = "The Vuil'raith Cabal",
    winnu = "The Winnu - Starting Tech Not Working",
    xxcha = "The Xxcha Kingdom - BREAKTHROUGH NOT REVEALED",
    yin = "The Yin Brotherhood",
    yssaril = "The Yssaril Tribes - BREAKTHROUGH NOT REVEALED"
};


export enum BREAKTHROUGH {
    BlueRed = 0,
    BlueYellow = 1,
    BlueGreen = 2,
    RedYellow = 3,
    RedGreen = 4,
    YellowGreen = 5
}

export enum COLOR {
    Blue = 0,
    Red = 1,
    Yellow = 2,
    Green = 3,
    Unit = 4,
}

export type Factions = {
    name: FACTION;
    startingTech: string[];
    breakthrough: BREAKTHROUGH;
}

export type Tech = {
    name: string;
    color: COLOR;
    preReqs: {
        blue: number;
        red: number;
        yellow: number;
        green: number;
    };
    faction?: string;
}

export const FACTIONS: Factions[] = [
    {
        name: FACTION.arborec,
        startingTech: ["Magen Defense Grid"],
        breakthrough: BREAKTHROUGH.RedGreen
    },
    {
        name: FACTION.argent,
        startingTech: ["Sarween Tools", "Neural Motivator", "Plasma Scoring"], // Chooses 2 from 3 options at start: Sarween Tools, Neural Motivator, Plasma Scoring
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.creuss,
        startingTech: ["Gravity Drive"],
        breakthrough: BREAKTHROUGH.BlueYellow
    },
    {
        name: FACTION.empyrean,
        startingTech: ["Dark Energy Tap"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.hacan,
        startingTech: ["Antimass Deflectors", "Sarween Tools"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.jolnar,
        startingTech: ["Neural Motivator", "Antimass Deflectors", "Sarween Tools", "Plasma Scoring"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.keleres,
        startingTech: ["Predictive Intelligence"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.l1z1x,
        startingTech: ["Neural Motivator", "Plasma Scoring"],
        breakthrough: BREAKTHROUGH.RedGreen
    },
    {
        name: FACTION.letnev,
        startingTech: ["Antimass Deflectors", "Plasma Scoring"],
        breakthrough: BREAKTHROUGH.BlueRed
    },
    {
        name: FACTION.mahact,
        startingTech: ["Bio-Stims", "Psychoarchaeology"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.mentak,
        startingTech: ["Sarween Tools", "Plasma Scoring"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.muaat,
        startingTech: ["Plasma Scoring"],
        breakthrough: BREAKTHROUGH.RedYellow
    },
    {
        name: FACTION.naalu,
        startingTech: ["Neural Motivator", "Sarween Tools"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.naazrokha,
        startingTech: ["Psychoarchaeology", "Scanlink Drone Network"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.nekro,
        startingTech: ["Dacxive Animators"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.nomad,
        startingTech: ["Sling Relay"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.norr,
        startingTech: [], // No starting technologies
        breakthrough: BREAKTHROUGH.BlueRed
    },
    {
        name: FACTION.ralnel,
        startingTech: [], 
        breakthrough: BREAKTHROUGH.YellowGreen
    },
    {
        name: FACTION.saar,
        startingTech: ["Antimass Deflectors"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.sol,
        startingTech: ["Neural Motivator", "Antimass Deflectors"],
        breakthrough: BREAKTHROUGH.YellowGreen
    },
    {
        name: FACTION.ul,
        startingTech: ["Scanlink Drone Network", "Antimass Deflectors"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.vuilraith,
        startingTech: ["Self Assembly Routines"],
        breakthrough: BREAKTHROUGH.RedGreen
    },
    {
        name: FACTION.winnu,
        startingTech: [], // Chooses any 1 level 0 technology at start
        breakthrough: BREAKTHROUGH.BlueRed
    },
    {
        name: FACTION.xxcha,
        startingTech: ["Graviton Laser System"],
        breakthrough: BREAKTHROUGH.BlueGreen
    },
    {
        name: FACTION.yin,
        startingTech: ["Sarween Tools"],
        breakthrough: BREAKTHROUGH.YellowGreen
    },
    {
        name: FACTION.yssaril,
        startingTech: ["Neural Motivator"],
        breakthrough: BREAKTHROUGH.BlueGreen
    }
];

export const GENERAL_TECHNOLOGIES: Tech[] = [
    // Blue
    {
        name: "Antimass Deflectors",
        color: COLOR.Blue,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Dark Energy Tap",
        color: COLOR.Blue,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Gravity Drive",
        color: COLOR.Blue,
        preReqs: {
            blue: 1,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Sling Relay",
        color: COLOR.Blue,
        preReqs: {
            blue: 1,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Fleet Logistics",
        color: COLOR.Blue,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Light-Wave Deflector",
        color: COLOR.Blue,
        preReqs: {
            blue: 3,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    
    // Red
    {
        name: "Plasma Scoring",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "AI Development Algorithm",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Self Assembly Routines",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Magen Defense Grid",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Duranium Armor",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 2,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Assault Cannon",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 3,
            yellow: 0,
            green: 0,
        }
    },
    
    // Yellow
    {
        name: "Sarween Tools",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Scanlink Drone Network",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Graviton Laser System",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 1,
            green: 0,
        }
    },
    {
        name: "Predictive Intelligence",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 1,
            green: 0,
        }
    },
    {
        name: "Transit Diodes",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        }
    },
    {
        name: "Integrated Economy",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 3,
            green: 0,
        }
    },
    
    // Green
    {
        name: "Neural Motivator",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Psychoarchaeology",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Bio-Stims",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 1,
        }
    },
    {
        name: "Dacxive Animators",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 1,
        }
    },
    {
        name: "Hyper Metabolism",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        }
    },
    {
        name: "X-89 Bacterial Weapon",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 3,
        }
    },

    // Unit
    {
        name: "Carrier II",
        color: COLOR.Unit,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Cruiser II",
        color: COLOR.Unit,
        preReqs: {
            blue: 1,
            red: 1,
            yellow: 1,
            green: 0,
        }
    },
    {
        name: "Destroyer II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 2,
            yellow: 0,
            green: 0,
        }
    },
    {
        name: "Dreadnought II",
        color: COLOR.Unit,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 1,
            green: 0,
        }
    },
    {
        name: "Fighter II",
        color: COLOR.Unit,
        preReqs: {
            blue: 1,
            red: 0,
            yellow: 0,
            green: 1,
        }
    },
    {
        name: "Infantry II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        }
    },
    {
        name: "PDS II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 1,
            green: 0,
        }
    },
    {
        name: "SpaceDock II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        }
    },
    {
        name: "War Sun",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 3,
            yellow: 1,
            green: 0,
        }
    },   
];

export const FACTION_TECHNOLOGIES: Tech[] = [
    // The Arborec
    {
        name: "Bioplasmosis",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        },
        faction: FACTION.arborec,
    },
    {
        name: "Letani Warrior II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        },
        faction: FACTION.arborec
    },
    
    // The Argent Flight
    {
        name: "Aerie Hololattice",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.argent,
    },
    {
        name: "Strike Wing Alpha II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 2,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.argent
    },
    
    // The Ghosts of Creuss
    {
        name: "Dimensional Splicer",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.creuss,
    },
    {
        name: "Wormhole Generator",
        color: COLOR.Blue,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.creuss,
    },
    
    // The Empyrean
    {
        name: "Aetherstream",
        color: COLOR.Blue,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.empyrean,
    },
    {
        name: "Voidwatch",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 1,
        },
        faction: FACTION.empyrean,
    },
    
    // The Emirates of Hacan
    {
        name: "Production Biomes",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        },
        faction: FACTION.hacan,
    },
    {
        name: "Quantum Datahub Node",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 3,
            green: 0,
        },
        faction: FACTION.hacan,
    },
    
    // The Universities of Jol-Nar
    {
        name: "E-res Siphons",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.jolnar,
    },
    {
        name: "Spacial Conduit Cylinder",
        color: COLOR.Blue,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.jolnar,
    },
    
    // The Council Keleres
    {
        name: "Agency Supply Network",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.keleres,
    },
    {
        name: "I.I.H.Q. Modernization",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.keleres,
    },
    
    // The L1Z1X Mindnet
    {
        name: "Inheritance Systems",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.l1z1x,
    },
    {
        name: "Super-Dreadnought II",
        color: COLOR.Unit,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.l1z1x
    },
    
    // The Barony of Letnev
    {
        name: "L4 Disruptors",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.letnev,
    },
    {
        name: "Non-Euclidean Shielding",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 2,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.letnev,
    },
    
    // The Mahact Gene Sorcerers
    {
        name: "Crimson Legionnaire II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        },
        faction: FACTION.mahact
    },
    {
        name: "Genetic Recombination",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 1,
        },
        faction: FACTION.mahact,
    },
    
    // The Mentak Coalition
    {
        name: "Mirror Computing",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 3,
            green: 0,
        },
        faction: FACTION.mentak,
    },
    {
        name: "Salvage Operations",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.mentak,
    },
    
    // The Embers of Muaat
    {
        name: "Magmus Reactor",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 2,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.muaat,
    },
    {
        name: "Prototype War Sun II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 3,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.muaat
    },
    
    // The Naalu Collective
    {
        name: "Hybrid Crystal Fighter II",
        color: COLOR.Unit,
        preReqs: {
            blue: 1,
            red: 0,
            yellow: 0,
            green: 1,
        },
        faction: FACTION.naalu
    },
    {
        name: "Neuroglaive",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 3,
        },
        faction: FACTION.naalu,
    },
    
    // The Naaz-Rokha Alliance
    {
        name: "Pre-Fab Arcologies",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 3,
        },
        faction: FACTION.naazrokha,
    },
    {
        name: "Supercharge",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.naazrokha,
    },
    
    // The Nekro Virus
    {
        name: "Valefar Assimilator X",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.nekro,
    },
    {
        name: "Valefar Assimilator Y",
        color: COLOR.Unit, 
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.nekro,
    },
    
    // The Nomad
    {
        name: "Memoria II",
        color: COLOR.Unit,
        preReqs: {
            blue: 1,
            red: 0,
            yellow: 1,
            green: 1,
        },
        faction: FACTION.nomad
    },
    {
        name: "Temporal Command Suite",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.nomad,
    },
    
    // Sardakk N'orr
    {
        name: "Exotrireme II",
        color: COLOR.Unit,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.norr
    },
    {
        name: "Valkyrie Particle Weave",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 2,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.norr,
    },
    
    // The Clan of Saar
    {
        name: "Chaos Mapping",
        color: COLOR.Blue,
        preReqs: {
            blue: 1,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.saar,
    },
    {
        name: "Floating Factory II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.saar
    },
    
    // The Federation of Sol
    {
        name: "Advanced Carrier II",
        color: COLOR.Unit,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.sol
    },
    {
        name: "Spec Ops II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        },
        faction: FACTION.sol
    },
    
    // The Titans of Ul
    {
        name: "Hel-Titan II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.ul
    },
    {
        name: "Saturn Engine II",
        color: COLOR.Unit,
        preReqs: {
            blue: 1,
            red: 1,
            yellow: 1,
            green: 0,
        },
        faction: FACTION.ul
    },
    
    // The Vuil'Raith Cabal
    {
        name: "Dimensional Tear II",
        color: COLOR.Unit,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.vuilraith
    },
    {
        name: "Vortex",
        color: COLOR.Red,
        preReqs: {
            blue: 0,
            red: 1,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.vuilraith,
    },
    
    // The Winnu
    {
        name: "Hegemonic Trade Policy",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.winnu,
    },
    {
        name: "Lazax Gate Folding",
        color: COLOR.Blue,
        preReqs: {
            blue: 2,
            red: 0,
            yellow: 0,
            green: 0,
        },
        faction: FACTION.winnu,
    },
    
    // The Xxcha Kingdom
    {
        name: "Instinct Training",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 1,
        },
        faction: FACTION.xxcha,
    },
    {
        name: "Nullification Field",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.xxcha,
    },
    
    // The Yin Brotherhood
    {
        name: "Impulse Core",
        color: COLOR.Yellow,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 2,
            green: 0,
        },
        faction: FACTION.yin,
    },
    {
        name: "Yin Spinner",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 2,
        },
        faction: FACTION.yin,
    },
    
    // The Yssaril Tribes
    {
        name: "Mageon Implants",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 3,
        },
        faction: FACTION.yssaril,
    },
    {
        name: "Transparasteel Plating",
        color: COLOR.Green,
        preReqs: {
            blue: 0,
            red: 0,
            yellow: 0,
            green: 1,
        },
        faction: FACTION.yssaril,
    }
];

export function getTechnologiesByFaction(faction: string): Tech[] {
    return FACTION_TECHNOLOGIES.filter(tech => tech.faction === faction);
}

export function getTechnologiesByColor(color: number): Tech[] {
    return FACTION_TECHNOLOGIES.filter(tech => tech.color === color);
}
