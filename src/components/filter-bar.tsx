'use client'

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Settings2 } from "lucide-react";
import FilterButton from "./filter-button";
import { useState, useRef, useEffect } from "react";
import { BiSearchAlt2 } from 'react-icons/bi';

export default function FilterBar() {
    const [searchActive, setSearchActive] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Detect outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                setSearchActive(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function handleSearch() {
        console.log("Searching...");
        setSearchActive(false);
    }

    return (
        <div
            ref={searchRef}
            className="relative flex flex-col sm:flex-row items-start sm:items-center bg-backgroundLayer1 rounded-3xl p-2 gap-2"
        >
            {/* Search input */}
            <div className="flex gap-2 items-center bg-backgroundLayer2 rounded-full p-2 flex-1 w-full sm:max-w-xl">
                <input
                    type="text"
                    placeholder="Search by location..."
                    className="bg-transparent outline-none rounded-3xl p-0.5 text-sm w-full text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-systemPink"
                    onFocus={() => setSearchActive(true)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                    }}
                />
                {searchActive ? (
                    <div
                        className="bg-systemPink px-2 py-1 rounded-full flex items-center justify-center cursor-pointer gap-1"
                        onClick={handleSearch}
                    >
                        Search <BiSearchAlt2 />
                    </div>
                ) : (
                    <Search className="w-6 h-6 text-labelSecondary" />
                )}
            </div>

            {/* Filters */}
            <AnimatePresence>
                {(searchActive || (isMounted && window.innerWidth >= 640)) && (
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2 sm:mt-0"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <FilterButton label="Any Price">
                            <div>
                                <button className="flex w-full px-4 py-2 text-sm hover:bg-backgroundLayer1 rounded-3xl">
                                    $500 - $1000
                                </button>
                                <button className="flex w-full px-4 py-2 text-sm hover:bg-backgroundLayer1 rounded-3xl">
                                    $1000 - $2000
                                </button>
                                <div className="flex items-center justify-between px-4 py-2">
                                    <span className="text-sm">Enable Alerts</span>
                                    <input type="checkbox" className="form-checkbox" />
                                </div>
                            </div>
                        </FilterButton>

                        <FilterButton label="2-4 Beds">
                            <div></div>
                        </FilterButton>

                        <FilterButton label="All Types">
                            <div></div>
                        </FilterButton>

                        <FilterButton label="More" icon={<Settings2 className="w-4 h-4 ml-1" />}>
                            <div></div>
                        </FilterButton>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
