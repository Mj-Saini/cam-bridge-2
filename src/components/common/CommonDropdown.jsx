

import { NavLink } from "react-router-dom"
import { DropdownArrow } from "./Icons"

const CommonDropdown = ({
    label,
    items = [],
    mobile = false,
    activeDropdown,
    setActiveDropdown,
    closeMobileMenu
}) => {
    const isOpen = activeDropdown === label

    const toggleDropdown = () => {
        setActiveDropdown(isOpen ? null : label)
    }

    const handleMouseEnter = () => {
        if (!mobile) setActiveDropdown(label)
    }

    const handleMouseLeave = () => {
        if (!mobile) setActiveDropdown(null)
    }

    // Desktop dropdown
    if (!mobile) {
        return (
            <div
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* Trigger */}
                <button
                    onClick={toggleDropdown}
                    className="flex items-center gap-2 font-medium py-2 capitalize"
                >
                    {label}
                    <span className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>
                        <DropdownArrow />
                    </span>
                </button>

                {/* ===== MEGA DROPDOWN - DESKTOP ===== */}
                {isOpen && (
                    <div className="fixed left-0 right-0 top-15 xl:top-25 z-50 px-4">
                        <div className="max-w-6xl mx-auto">
                            <div
                                className="bg-[#000000]/70 
                                rounded-lg shadow-2xl backdrop-blur-3xl p-4 xl:p-6 w-full
                                transition-all duration-300 ease-in-out
                                opacity-100 translate-y-0"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 text-white">
                                    {/* LEFT COLUMN */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-white/30">
                                            {label}
                                        </h3>
                                        <ul className="space-y-3">
                                            {items.slice(0, Math.ceil(items.length / 2)).map((item) => (
                                                <li key={item.name}>
                                                    <NavLink
                                                        to={item.path}
                                                        onClick={() => setActiveDropdown(null)}
                                                        className="ff_assistant text-white/80 text-semibold hover:text-white transition block py-1 capitalize"
                                                    >
                                                        {item.name}
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* RIGHT COLUMN */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-white/30">
                                            My Investor Personality
                                        </h3>
                                        <ul className="space-y-3">
                                            {items.slice(Math.ceil(items.length / 2)).map((item) => (
                                                <li key={item.name}>
                                                    <NavLink
                                                        to={item.path}
                                                        onClick={() => setActiveDropdown(null)}
                                                        className="ff_assistant text-white/80 text-semibold hover:text-white transition block py-1 capitalize"
                                                    >
                                                        {item.name}
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        )
    }

    // Mobile dropdown
    return (
        <div className="w-full">
            {/* Trigger */}
            <button
                onClick={toggleDropdown}
                className="flex items-center justify-between w-full font-medium text-left capitalize"
            >
                {label}
                <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                    <DropdownArrow />
                </span>
            </button>

            {/* ===== ACCORDION DROPDOWN - MOBILE ===== */}
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-200 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="bg-linear-to-br from-[#0F1C24] via-[#162630] to-[#0C151C] px-4 py-3 space-y-4">
                    {/* LEFT COLUMN */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 pb-2 border-b border-white/20 text-white">
                            {label}
                        </h3>
                        <ul className="space-y-2">
                            {items.slice(0, Math.ceil(items.length / 2)).map((item) => (
                                <li key={item.name}>
                                    <NavLink
                                        to={item.path}
                                        onClick={closeMobileMenu}
                                        className="text-white/70 hover:text-white transition block py-2 text-sm capitalize"
                                    >
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3 pb-2 border-b border-white/20 text-white">
                            My Investor Personality
                        </h3>
                        <ul className="space-y-2">
                            {items.slice(Math.ceil(items.length / 2)).map((item) => (
                                <li key={item.name}>
                                    <NavLink
                                        to={item.path}
                                        onClick={closeMobileMenu}
                                        className="text-white/70 hover:text-white transition block py-2 text-sm capitalize"
                                    >
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CommonDropdown