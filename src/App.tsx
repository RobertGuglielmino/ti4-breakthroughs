import { useState } from 'react'
import './App.css'
import { FACTION, FACTION_TECHNOLOGIES, FACTIONS, GENERAL_TECHNOLOGIES, type Tech } from './models/models'
import { getTechPrereqs, getTechPrereqsBreakthrough } from './utils/resolver'
import TechChip from './TechChip'

function App() {
  const [currentFaction, setCurrentFaction] = useState<string>(FACTION.arborec);
  const [breakthrough, setBreakthrough] = useState(false);

  const selectedFaction = FACTIONS.find(f => f.name === currentFaction);

  const currTechPrereqs = getTechPrereqs(selectedFaction!.name);
  const currTechPrereqBreakthroughs = getTechPrereqsBreakthrough(selectedFaction!.name, selectedFaction!.breakthrough);

  const techDistanceArray = techBasisToDistanceMap(currTechPrereqs);
  const techDistanceArrayBreakthroughs = techBasisToDistanceMap(currTechPrereqBreakthroughs);

  // console.log("TECHS", currTechPrereqs.blue, currTechPrereqs.red, currTechPrereqs.yellow, currTechPrereqs.green);


  function techBasisToDistanceMap(prereqs: {
    blue: number;
    red: number;
    yellow: number;
    green: number;
  }) {
    const map: Tech[][] = new Array([], [], [], [], [], []);

    [...GENERAL_TECHNOLOGIES, ...FACTION_TECHNOLOGIES].forEach(tech => {
      if (tech.faction && tech.faction != currentFaction) return;

      if (selectedFaction?.startingTech.includes(tech.name)) {
        map[0].push(tech);
        return;
      };

      let distance = 0;

      distance += Math.max(0, tech.preReqs.blue - prereqs.blue);
      distance += Math.max(0, tech.preReqs.red - prereqs.red);
      distance += Math.max(0, tech.preReqs.yellow - prereqs.yellow);
      distance += Math.max(0, tech.preReqs.green - prereqs.green);

      map[distance + 1].push(tech);
    });

    return map;
  }

  // will not show a difference if breakthrough is not selected
  function differentDistanceFromBasis(searchName: string, distance: number) {
    return techDistanceArray[distance].find(tech => tech.name === searchName) === undefined;
  }


  return (
    <>
      <div className="min-h-screen relative text-white">
        <div
          className="absolute inset-0 min-h-screen backdrop-blur-xs bg-[url('./bg_image.png')] bg-cover bg-center brightness-30 opacity-100"
        ></div>

        <div className="relative z-10">
          <div className="font-astro flex flex-col gap-4 align-center justify-center w-auto ">
            <div className="flex flex-col max-w-auto align-center justify-center">

              <div className="flex flex-row gap-4 justify-center">
                <div>Has Breakthrough?</div>
                <input onChange={() => setBreakthrough(!breakthrough)} type="checkbox" />
              </div>

              <div className="flex flex-col justify-center align-center">
                <div className="text-xl text-center font-bold">
                  FACTION
                </div>

                <div className="w-auto flex flex-row justify-center">
                  <select className="bg-white text-black" onChange={(e) => setCurrentFaction(e.target.value)}>
                    {FACTIONS.map(faction => (<option key={faction.name} value={faction.name}>{faction.name}</option>))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col  sm:flex-row w-auto justify-center align-center">
              {(breakthrough ? techDistanceArrayBreakthroughs : techDistanceArray).map((distance, index) => {
                return <div key={index}>
                  <div className={`flex flex-col text-center px-2 sm:w-50 h-full ${index != 0 ? "max-sm:border-t-2 sm:border-l-2 border-dashed border-gray-400" : ""}`}>
                    {index != 0 ? `${index} away` : "Starting Tech"}
                    {distance.map(tech => {
                      return <TechChip key={tech.name} name={tech.name} color={tech.color} differentBreakthroughLevel={differentDistanceFromBasis(tech.name, index)} />
                    })}
                  </div>
                </div>
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
