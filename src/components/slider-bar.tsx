"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface SliderTabBarProps {
  tabs: string[];
  onTabSelected?: (index: number) => void; // void callback with tab index
}

const SliderTabBar: React.FC<SliderTabBarProps> = ({ tabs, onTabSelected }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Position the pill whenever activeIndex changes
  useEffect(() => {
    const btn = btnRefs.current[activeIndex];
    const container = containerRef.current;

    if (btn && container) {
      const rect = btn.getBoundingClientRect();
      const crect = container.getBoundingClientRect();

      setPillStyle({
        left: rect.left - crect.left,
        width: rect.width,
      });
    }
  }, [activeIndex, tabs]);

  const handleClick = (index: number) => {
    setActiveIndex(index);
    if (onTabSelected) {
      onTabSelected(index);
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div
        ref={containerRef}
        className="relative flex bg-backgroundLayer1 rounded-full p-1"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab}
            ref={(el) => {
              btnRefs.current[i] = el;
            }}
            onClick={() => handleClick(i)}
            className={`relative z-10 px-6 py-2 text-sm font-medium rounded-full transition-colors
              ${
                activeIndex === i
                  ? "text-backgroundPrimary"
                  : "text-labelSecondary"
              }`}
          >
            {tab}
          </button>
        ))}

        {/* Quick animation pill */}
        <motion.div
          className="absolute top-1 bottom-1 rounded-full bg-systemPink"
          animate={pillStyle}
          transition={{ duration: 0.09, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default SliderTabBar;
