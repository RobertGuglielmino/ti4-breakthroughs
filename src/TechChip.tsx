import type { COLOR } from "./models/models";

interface TechChipProps {
    name: string,
    color: COLOR,
    differentBreakthroughLevel: boolean
}

const TechChip = ({ name, color, differentBreakthroughLevel }: TechChipProps) => {
    const colorStyle = getColorStyles(color)

    return (<div className={`font-astro text-xs border-2 rounded h-auto flex flex-row items-center w-full py-1 my-1 ${colorStyle} opacity-100`}>
        {differentBreakthroughLevel && <div className="w-auto mx-1 flex-none font-bold text-orange-300">
            !
        </div>}
        <div className="flex-grow">
            {name}
        </div>
        {differentBreakthroughLevel && <div className="w-auto mx-1 flex-none font-bold text-orange-300">
            !
        </div>}
    </div>);
}


// Tailwind doesn't accept properties with dynamic values, so we have to do it this way.
function getColorStyles(colorInput: COLOR) {
    if (colorInput === 1) {
        return "text-red-100 bg-red-800 border-red-500";
    }

    if (colorInput === 0) {
        return "text-sky-100 bg-sky-800 border-sky-600";
    }

    if (colorInput === 3) {
        return "text-green-100 bg-green-800 border-green-600";
    }

    if (colorInput === 2) {
        return "text-yellow-100 bg-yellow-800 border-yellow-400";
    }

    if (colorInput === 4) {
        return "text-zinc-200 bg-zinc-800 border-zinc-300";
    }

    return "text-slate-300 bg-slate-800 border-slate-300";
}


export default TechChip;
