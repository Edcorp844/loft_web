import { Info } from "lucide-react";
import FilterSwitch from "./filter-switch";

const MoreFilterOptions = () => {
    return (<div className="relative flex items-center bg-backgroundLayer1 rounded-full p-2 gap-2">
        <FilterSwitch label={"Family Mode"} callBack={function (): void {
            throw new Error("Function not implemented.");
        }} withSwitch={true} defaultOn={true} icon={<Info className="w-4 h-4 ml-1 text-labelSecondary" />} />

        <FilterSwitch label={"Map View"} callBack={function (): void {
            throw new Error("Function not implemented.");
        }} withSwitch={true} />

    </div>);
}

export default MoreFilterOptions;