'use client'

import SliderTabBar from "./slider-bar";
import TopBarButtons from "./topbar-buttons";
import Image from "next/image";


export default function NavBar() {
    return (
        <nav className="px-4 py-2 flex justify-between items-center ">
            {/* Left: Logo */}
            <div className="flex justify-start">
                <Image
                    src="/Logo.png"
                    alt="Logo"
                    width={60}
                    height={60}
                    className="object-contain"
                />
            </div>

            {/* Center: SliderTabBar */}
            <div className="flex justify-center">
                <SliderTabBar
                    tabs={["Buy", "Rent", "Book"]}
                    onTabSelected={(i) => console.log("Selected tab index:", i)}
                />
            </div>

            {/* Right: TopBarButtons */}
            <div className="flex justify-end">
                <TopBarButtons
                    notifications={3}
                    messages={5}
                    profileUrl="https://cdn.dribbble.com/users/2909840/avatars/normal/6d71adece23faee22c3b83f2fc500a0f.png?"
                    onNotificationsClick={() => console.log("Notifications clicked")}
                    onMessagesClick={() => console.log("Messages clicked")}
                    onProfileClick={() => console.log("Profile clicked")}
                />
            </div>
        </nav>
    )
}