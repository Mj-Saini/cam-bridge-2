import { useEffect, useState } from "react"
import { CheckIcon, CrossIcon, DropdownArrow, FilterIcon, HighPerformNoteIcon, PerformanceIcon, SearchIcon,   } from "../common/Icons"
import Separator from "../common/Separator"

const FilterSidebar = ({ filters, setShowSidebar }) => {
    const [value, setValue] = useState(50000)
    const [quickFilters, setQuickFilters] = useState(filters.quick)

    const toggleQuick = (index) => {
        setQuickFilters((prev) =>
            prev.map((item, i) =>
                i === index ? { ...item, active: !item.active } : item
            )
        )
    }



    useEffect(() => {
        const percent = ((value - 1000) / (100000 - 1000)) * 100
        document.documentElement.style.setProperty("--fill", percent + "%")
    }, [value])
    
    return (
        <div className="bg-white md:border md:border-[#A8A8A8] rounded-xl lg:p-4 xl:p-6 space-y-6 h-fit">

            <div className="flex justify-center mb-2 xl:mb-0">
                <span className="xl:hidden inline-flex w-6 h-1 bg-[#CCCCCC] rounded-full"></span>
            </div>
            <div className="flex justify-end xl:mb-0">
                <button onClick={() => setShowSidebar(prev => !prev)} className=" text-[#404040] lg:hidden inline-flex text-4xl">&times;</button>
            </div>
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <h3 className="ff_assistant text-lg xl:text-xl font-semibold">Mutual Funds</h3>
                <button className="text-xs text-[#404040] hidden lg:inline-flex">Reset Filters</button>
              
            </div>

            {/* SEARCH */}
            <div className="hidden lg:flex gap-2 items-center border border-[#F6F6F6] rounded-lg p-3 bg-[#FAFAFA]">
                <SearchIcon />
                <input
                    type="search"
                    placeholder="Search"
                    className="bg-transparent border-none outline-none w-full text-sm"
                />
            </div>

            <Separator className="border-t border-[#E5E5E5]" />

            {/* APPLIED FILTERS */}
            <div>
                <p className="text-sm mb-2">Applied Filters</p>
                <div className="flex flex-wrap gap-2">
                    {filters.applied.map((f, i) => (
                        <span
                            key={i}
                            className="text-xs text-white px-2 py-1 bg-[#013E99] rounded flex items-center gap-1"
                        >
                            {f} <CrossIcon />
                        </span>
                    ))}
                </div>
            </div>

            {/* RECOMMENDED / TOP RATED CARDS */}
            <div className="grid grid-cols-2 gap-3">
                {quickFilters.map((q, i) => (
                    <div
                        key={i}
                        onClick={() => toggleQuick(i)}
                        className={`border rounded-lg p-3 flex flex-col items-center justify-center text-sm font-medium cursor-pointer transition
                            ${q.active ? "border-[#013E99] bg-[#F5F9FF]" : "border-[#E5E5E5]"}`}
                    >
                        <div className="flex items-center justify-between w-full mb-4 xl:mb-8">
                            <span><HighPerformNoteIcon /></span>
                            <div className={`w-4 h-4 border rounded flex items-center justify-center ${q.active ? "bg-[#013E99] border-[#013E99]" : "border-[#BDBDBD]"}`}>
                                {q.active && <CheckIcon className="text-white w-3 h-3" />}
                            </div>
                       </div>
                        <p className={` ${q.lableStyling}`}>{q.label}</p>
                    </div>
                ))}
            </div>

            {/* FUND CATEGORY */}
            <div>
                <p className="ff_assistant text-sm font-normal text-[#0D0D0D] mb-2">Fund Category</p>
                <div className="ps-4">
                    {filters.categories.map((c, i) => (
                        <label key={i} className="ff_assistant font-semibold flex items-center gap-2 text-xs leading-6 py-2 text-black">
                            <input type="checkbox" className="accent-[#8B6B47]" />
                            {c}
                        </label>
                    ))}
                </div>
            </div>

            {/* MIN INVESTMENT */}
            <div>
                <div className="flex justify-between items-center mb-2">
                    <p className="ff_assistant text-[#0D0D0D] text-sm font-normal leading-6">Minimum Investment</p>
                    <div className="font-normal border border-[#1314154D] px-2 py-1 rounded text-sm">₹{filters.minInvestment}</div>
                </div>

                <input
                    type="range"
                    min="1000"
                    max="100000"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full gradient-accent"
                />
            </div>

            {/* ADVANCED FILTERS */}
            <div className="space-y-3">
                <p className="ff_assistant text-sm font-normal text-[#0D0D0D] mb-2">Advanced Filters</p>

                
                <div className="ps-4">

                {filters.advanced.map((a, i) => (
                    <div
                        key={i}
                        className="ff_assistant font-semibold flex items-center gap-2 text-xs leading-6 py-2 text-black cursor-pointer justify-between"
                    >
                        {a}
                        <DropdownArrow />
                    </div>
                ))}
                </div>
            </div>
        </div>
    )
}

export default FilterSidebar
