import {
  BREAKTHROUGH,
  COLOR,
  FACTION,
  FACTIONS,
  GENERAL_TECHNOLOGIES,
} from "../models/models";

export interface PlayerTechCounts {
  blue: number;
  red: number;
  yellow: number;
  green: number;
}

function getTechColorBasis(faction: FACTION) {
  return FACTIONS.find((f) => f.name === faction)!.startingTech.map(
    (tech) => {
      console.log(tech);
      return GENERAL_TECHNOLOGIES.find((t) => t.name === tech)!.color
    }
  );
}

export function getTechPrereqs(faction: string, variableStartingTechs?: string[]) {
  const selectedFaction = FACTIONS.find((f) => f.name === faction);
  let colors: COLOR[];

  if (variableStartingTechs !== undefined) {
    colors = variableStartingTechs.map(
    (tech) => {
      return GENERAL_TECHNOLOGIES.find((t) => t.name === tech)!.color
    }
  );
  } else {
    colors = getTechColorBasis(selectedFaction!.name);
  }
  

  return {
    blue: colors.filter((c) => c === COLOR.Blue).length,
    red: colors.filter((c) => c === COLOR.Red).length,
    yellow: colors.filter((c) => c === COLOR.Yellow).length,
    green: colors.filter((c) => c === COLOR.Green).length,
  };
}

export function getTechPrereqsBreakthrough(
  faction: string, variableStartingTechs?: string[]
) {
  const selectedFaction = FACTIONS.find(f => f.name === faction);
  const breakthrough = selectedFaction!.breakthrough;
  let colors: COLOR[];
  
  if (variableStartingTechs !== undefined) {
    colors = variableStartingTechs.map(
    (tech) => {
      return GENERAL_TECHNOLOGIES.find((t) => t.name === tech)!.color
    }
  );
  } else {
    colors = getTechColorBasis(selectedFaction!.name);
  } 

  const blue = colors.filter((c) => c === COLOR.Blue).length;
  const red = colors.filter((c) => c === COLOR.Red).length;
  const yellow = colors.filter((c) => c === COLOR.Yellow).length;
  const green = colors.filter((c) => c === COLOR.Green).length;

  switch (breakthrough) {
    case BREAKTHROUGH.BlueRed:
      return {
        blue: blue + red,
        red: blue + red,
        yellow: yellow,
        green: green,
      };
    case BREAKTHROUGH.BlueYellow:
      return {
        blue: blue + yellow,
        red: red,
        yellow: blue + yellow,
        green: green,
      };
    case BREAKTHROUGH.BlueGreen:
      return {
        blue: blue + green,
        red: red,
        yellow: yellow,
        green: blue + green,
      };
    case BREAKTHROUGH.RedYellow:
      return {
        blue: blue,
        red: red + yellow,
        yellow: red + yellow,
        green: green,
      };
    case BREAKTHROUGH.RedGreen:
      return {
        blue: blue,
        red: red + green,
        yellow: yellow,
        green: red + green,
      };
    case BREAKTHROUGH.YellowGreen:
      return {
        blue: blue,
        red: green,
        yellow: yellow + green,
        green: yellow + green,
      };
    default:
      throw new Error(`Invalid breakthrough: ${breakthrough}`);
  }
}

