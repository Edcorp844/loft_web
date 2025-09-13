"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const MenuButton: React.FC<{ onToggle?: (open: boolean) => void }> = ({ onToggle }) => {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (onToggle) onToggle(next);
  };

  return (
    <button
      onClick={toggle}
      className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-neutral-800 hover:bg-gray-300 dark:hover:bg-neutral-700 transition-colors"
    >
      {/* Top line */}
      <motion.span
        className="absolute w-5 h-0.5 bg-black dark:bg-white rounded"
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
      {/* Middle line */}
      <motion.span
        className="absolute w-5 h-0.5 bg-black dark:bg-white rounded"
        animate={open ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
      {/* Bottom line */}
      <motion.span
        className="absolute w-5 h-0.5 bg-black dark:bg-white rounded"
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </button>
  );
};

export default MenuButton;
