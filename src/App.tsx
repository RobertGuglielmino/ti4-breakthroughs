import {  useState } from 'react'
import './App.css'
import { FACTION, FACTION_TECHNOLOGIES, FACTIONS, GENERAL_TECHNOLOGIES, type Tech } from './models/models'
import { getTechPrereqs, getTechPrereqsBreakthrough } from './utils/resolver'
import TechChip from './TechChip'

function App() {
  const [currentFaction, setCurrentFaction] = useState<string>(FACTION.arborec);
  const [breakthrough, setBreakthrough] = useState(false);
  const [variableStartingTechs, setVariableStartingTechs] = useState<string[]>([]);

  const selectedFaction = FACTIONS.find(f => f.name === currentFaction);

  const startingTechs = selectedFaction!.techSelectCount === undefined ? 
    selectedFaction!.startingTech
    : variableStartingTechs


  const currTechPrereqs = (selectedFaction!.techSelectCount === undefined) ?
    getTechPrereqs(currentFaction)
    : getTechPrereqs(currentFaction, variableStartingTechs);
  const currTechPrereqBreakthroughs = (selectedFaction!.techSelectCount === undefined) ?
    getTechPrereqsBreakthrough(currentFaction)
    : getTechPrereqsBreakthrough(currentFaction, variableStartingTechs);

    
  const techDistanceArray = techBasisToDistanceMap(currTechPrereqs);
  const techDistanceArrayBreakthroughs = techBasisToDistanceMap(currTechPrereqBreakthroughs);


  function techBasisToDistanceMap(prereqs: {
    blue: number;
    red: number;
    yellow: number;
    green: number;
  }) {
    const map: Tech[][] = new Array([], [], [], [], [], []);

    [...GENERAL_TECHNOLOGIES, ...FACTION_TECHNOLOGIES].forEach(tech => {
      if (tech.faction && tech.faction != currentFaction) return;

      if (selectedFaction?.startingTech.includes(tech.name) && variableStartingTechs.includes(tech.name)) {
        map[0].push(tech);
        return;
      };

      let distance = 0;

      distance += Math.max(0, tech.preReqs.blue - prereqs.blue);
      distance += Math.max(0, tech.preReqs.red - prereqs.red);
      distance += Math.max(0, tech.preReqs.yellow - prereqs.yellow);
      distance += Math.max(0, tech.preReqs.green - prereqs.green);

      if (currentFaction === FACTION.jolnar && distance >= 2) distance--;

      map[distance + 1].push(tech);
    });

    return map;
  }

  // will not show a difference if breakthrough is not selected
  function differentDistanceFromBasis(searchName: string, distance: number) {
    return techDistanceArray[distance].find(tech => tech.name === searchName) === undefined;
  }

  function updateVariableStartingTechs(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.checked) setVariableStartingTechs([...variableStartingTechs, e.target.value]);
    else {
      const newIndex = variableStartingTechs.indexOf(e.target.value);
      setVariableStartingTechs([...variableStartingTechs.slice(0, newIndex), ...variableStartingTechs.slice(newIndex + 1)]);
    }
  }

  function handleClickFaction(e: React.ChangeEvent<HTMLSelectElement>) {
    setVariableStartingTechs([]);
    setCurrentFaction(e.target.value);
  }


  return (
    <>
      <div className="min-h-screen relative text-white">
        <div
          className="absolute inset-0 min-h-screen backdrop-blur-xs bg-[url('./bg_image.png')] bg-cover bg-center brightness-30 opacity-100"
        ></div>

        <div className="relative z-10">
          <div className="font-astro flex flex-col gap-4 justify-center  align-center w-auto ">
            <div className="flex flex-col max-w-auto gap-8 align-center justify-center">
              <div className="flex flex-col gap-4 justify-center align-center">
                <div className="text-xl text-center font-bold">
                  FACTION
                </div>

                <div className="w-auto flex flex-row justify-center">
                  <select className="bg-white text-black" onChange={(e) => handleClickFaction(e)}>
                    {FACTIONS.map(faction => (<option key={faction.name} value={faction.name}>{faction.name}</option>))}
                  </select>
                </div>
              </div>

              <div className="flex flex-row gap-4 justify-center">
                <div>Has Breakthrough?</div>
                <input onChange={() => setBreakthrough(!breakthrough)} type="checkbox" />
              </div>

              {selectedFaction!.techSelectCount && <div className="flex flex-col items-center">
                What starting techs?
                <div className="grid grid-cols-4 gap-2 max-w-1/2">
                  {selectedFaction!.startingTech.map(tech => {
                    return <div className="flex flex-row gap-1 justify-self-end">
                      <div>{tech}</div>
                      <input key={selectedFaction!.name.concat(tech)} value={tech} onChange={(e) => updateVariableStartingTechs(e)} type="checkbox" />
                    </div>
                  })}
                </div>
              </div>}
            </div>

            <div className="flex flex-col  sm:flex-row w-auto justify-center align-center">
              {(breakthrough ? techDistanceArrayBreakthroughs : techDistanceArray).map((distance, index) => {

                return <div key={index}>
                  <div className={`flex flex-col text-center px-2 sm:w-50 h-full ${index != 0 ? "max-sm:border-t-2 sm:border-l-2 border-dashed border-gray-400" : ""}`}>
                    {index != 0 ? `${index} away` : "Starting Tech"}
                    {index == 0 && startingTechs.map((t) => {
                      const startingTech = GENERAL_TECHNOLOGIES.find(tech => tech.name === t)!
                      return <TechChip key={startingTech.name} name={startingTech.name} color={startingTech.color} differentBreakthroughLevel={false} />
                    })}
                    {index != 0 && distance.map(tech => {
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
