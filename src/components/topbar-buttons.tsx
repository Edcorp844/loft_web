"use client";

import { Bell, MessageSquare, UserRoundCog } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TopBarButtonsProps {
  notifications?: number;
  messages?: number;
  profileUrl: string;
  onNotificationsClick?: () => void;
  onMessagesClick?: () => void;
  onProfileClick?: () => void;
}

const TopBarButtons: React.FC<TopBarButtonsProps> = ({
  notifications = 0,
  messages = 0,
  profileUrl,
  onNotificationsClick,
  onMessagesClick,
  onProfileClick,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const hasAnyBadge = notifications > 0 || messages > 0;

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="flex items-center gap-2 relative">
      {/* === Desktop & Tablet Buttons === */}
      <div className="hidden sm:flex items-center gap-2">
        {/* Notifications */}
        <button
          onClick={onNotificationsClick}
          className="relative w-10 h-10 flex items-center justify-center rounded-full bg-backgroundLayer1 hover:bg-backgroundLayer2 transition-colors"
        >
          <Bell className="w-5 h-5 text-black dark:text-white" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-xs font-bold rounded-full bg-systemPink text-white">
              {notifications}
            </span>
          )}
        </button>

        {/* Messages */}
        <button
          onClick={onMessagesClick}
          className="relative w-10 h-10 flex items-center justify-center rounded-full bg-backgroundLayer1 hover:bg-backgroundLayer2 transition-colors"
        >
          <MessageSquare className="w-5 h-5 text-black dark:text-white" />
          {messages > 0 && (
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-xs font-bold rounded-full bg-systemPink text-white">
              {messages}
            </span>
          )}
        </button>

        {/* Profile (desktop simple) */}
        <button
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full border-2 border-gray-300 dark:border-neutral-700 hover:scale-105 transition-transform overflow-hidden"
        >
          <Image
            src={profileUrl}
            alt="Profile"
            width={40}
            height={40}
            className="object-cover"
          />
        </button>
      </div>

      {/* === Mobile Profile (menu trigger) === */}
      <div className="sm:hidden" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="relative w-10 h-10 rounded-full border-2 border-gray-300 dark:border-neutral-700 hover:scale-105 transition-transform"
        >
          <div className="w-full h-full rounded-full overflow-hidden">
            <Image
              src={profileUrl}
              alt="Profile"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>

          {/* Badge dot */}
          {hasAnyBadge && (
            <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-systemPink border-2 border-background dark:border-background"></span>
          )}
        </button>

        {/* Dropdown Menu with animation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-0.5 w-48 rounded-3xl shadow-xl p-2 bg-background border border-separator overflow-hidden z-50"
            >
              {/* Notifications */}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onNotificationsClick?.();
                }}
                className="flex items-center rounded-3xl justify-between w-full px-4 py-2 text-sm hover:bg-backgroundLayer2"
              >
                <span className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Notifications
                </span>
                {notifications > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-systemPink text-white">
                    {notifications}
                  </span>
                )}
              </button>

              {/* Messages */}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onMessagesClick?.();
                }}
                className="flex items-center justify-between rounded-3xl w-full px-4 py-2 text-sm hover:bg-backgroundLayer2"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Messages
                </span>
                {messages > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-systemPink text-white">
                    {messages}
                  </span>
                )}
              </button>

              <div className="px-2 py-1">
                <div className="border-b border-separator w-full"></div>
              </div>

              {/* Profile */}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onProfileClick?.();
                }}
                className="flex items-center rounded-3xl justify-between w-full px-4 py-2 text-sm hover:bg-backgroundLayer2"
              >
                <span className="flex items-center gap-2">
                  <UserRoundCog className="w-4 h-4" />
                  Profile
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TopBarButtons;
