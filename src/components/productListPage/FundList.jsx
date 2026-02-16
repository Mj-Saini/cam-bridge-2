import { useState } from "react"
import { FilterIcon, HighPerformNoteIcon, LockIcon, SearchIcon } from "../common/Icons"

const iconMap = {
    lock: <LockIcon />,
}
const FundList = ({ funds, setShowSidebar }) => {
    const [activeIndex, setActiveIndex] = useState(null)
    return (
        <div className="space-y-4">

            <div className="flex xl:hidden items-center justify-between">
                <h3 className="ff_assistant text-lg xl:text-xl font-semibold">Mutual Funds</h3>
                <button className="text-xs text-[#404040]">Reset Filters</button>
            </div>
            {/* SEARCH */}
            <div className="flex xl:hidden gap-2 items-center border border-[#F6F6F6] rounded-lg p-3 bg-[#FAFAFA]">
                            <SearchIcon />
                            <input
                                type="search"
                                placeholder="Search"
                                className="bg-transparent border-none outline-none w-full text-sm"
                            />
                        </div>
            <div className="flex items-center justify-between">
                <p className="text-base text-[#212121]">
                &lt; Showing {funds.length} Results &gt;
            </p>
         
                <button onClick={() => setShowSidebar(prev => !prev)} className=" xl:hidden flex gap-2 items-center font-semibold text-sm text_gradient">Filter <FilterIcon/></button>
            </div>

            {funds.map((fund, i) => (
                <div
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`bg-white border border-[#E6E6E6] rounded-lg px-4 py-3 ${activeIndex === i
                            ? "gradient_border"
                            : "bg-white border border-[#E6E6E6]"
    }`}
                >
                    {/* ===== TOP ROW ===== */}
                    <div className="flex flex-wrap justify-between items-start gap-4">

                        {/* LEFT: LOGO + NAME */}
                        <div className="flex items-center gap-2">
                            <img src={fund.img} alt={fund.name} className="w-6 h-6" />
                            <h4 className="text-base text-[#212121] font-medium">
                                {fund.name}
                            </h4>
                        </div>

                        <div className="flex justify-between items-start flex-wrap max-md:w-full md:gap-2">
                            {/* RIGHT: TAG BUTTONS */}
                            <div className="flex flex-wrap gap-2 max-md:w-2/3">
                                {fund.tags.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className={`text-xs flex gap-2 items-center px-1.5 py-1  
                    ${tag.style === "outline"
                                                ? "border-[#B08968] text_gradient border-b bg-white"
                                                : "border-[#CFCFCF] text-[#828282] rounded border"
                                            } `}
                                    >
                                        {tag.label}
                                        <span>{tag.icon && iconMap[tag.icon]}</span>
                                    </span>
                                ))}
                            </div>
                            <div className="flex flex-wrap justify-end gap-2 max-md:w-1/3">
                                {fund.rating.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className={`text-xs flex gap-2 items-center px-1.5 py-1  
                    ${tag.style === "outline"
                                                ? "border-[#B08968] text_gradient border-b bg-white"
                                                : "border-[#CFCFCF] text-[#828282] rounded border"
                                            } `}
                                    >
                                        {tag.label}
                                        <span>{tag.icon && iconMap[tag.icon]}</span>
                                    </span>
                                ))}
                            </div>
                       </div>
                    </div>

                    {/* ===== STATS ROW ===== */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4">

                        {fund.stats.map((stat, idx) => (
                            <div key={idx}>
                                <p
                                    className={`text-sm font-medium ${stat.highlight ? "text-[#135530]" : "text-[#212121]"
                                        }`}
                                >
                                    {stat.value}
                                </p>
                                <p className={`ff_assistant text-xs text-[#666666] font-normal ${stat.highlight ? "text-[#135530]" : ""
                                        }`}>{stat.label}</p>
                            </div>
                        ))}

                    </div>
                    {fund.performingNote?.map((note,i) => (
                        <div key={i} className="flex gap-1 items-center mt-2 xl:mt-4">
                            <span><HighPerformNoteIcon /></span>
                            <p className="ff_assistant text-xs font-semibold text-[#212121]">{note}</p>
                        </div>
                    ))}
                    
                </div>
            ))}
        </div>
    )
}

export default FundList
