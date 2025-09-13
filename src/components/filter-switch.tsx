
"use client";

import { useState } from "react";

interface FilterSwitchProps {
  label: string;
  icon?: React.ReactNode;          // optional icon
  callBack: () => void;
  withSwitch?: boolean;            // toggle switch option
  defaultOn?: boolean;             // initial switch state
  onSwitchChange?: (state: boolean) => void; // callback when switch changes
}

const FilterSwitch: React.FC<FilterSwitchProps> = ({
  label,
  icon,
  callBack,
  withSwitch = false,
  defaultOn = false,
  onSwitchChange,
}) => {
  const [isOn, setIsOn] = useState(defaultOn);

  const toggleSwitch = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent button click firing when toggling switch
    const next = !isOn;
    setIsOn(next);
    if (onSwitchChange) onSwitchChange(next);
  };

  return (
    <div>

      <button
        onClick={callBack}
        className="flex items-center gap-2 bg-backgroundLayer2 rounded-full p-2 text-sm hover:bg-backgroundLayer3 transition-colors"
      >
        {withSwitch && (
          <div
            onClick={toggleSwitch}
            className={`px-0.5 relative w-11 h-6 flex items-center rounded-full cursor-pointer transition-colors ${isOn ? "bg-systemPink" : "bg-gray1"
              }`}
          >
            <div
              className={`absolute w-5 h-5 shadow-xl rounded-full bg-white shadow transform transition-transform ${isOn ? "translate-x-5" : "translate-x-0"
                }`}
            />
          </div>
        )}
        <span>{label}</span>

        {/* Switch (if enabled) */}


        {/* Optional icon */}
        {icon && <span className="ml-1">{icon}</span>}
      </button>
    </div>
  );
};

export default FilterSwitch;
