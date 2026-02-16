import { SearchIcon } from "../common/Icons"
import Separator from "../common/Separator"

const ProductSidebar = ({ categories, activeTab, setActiveTab }) => {
    return (
        <div className="bg-white border border-[#A8A8A8] rounded p-4 xl:p-8 space-y-3 xl:space-y-6">
            <div className="border-b pb-3 xl:pb-6">
                <h3 className="ff_assistant text-lg xl:text-xl font-semibold mb-6">Explore Products</h3>

                <div className=" flex gap-2 lg:gap-3.5 items-center border border-[#F6F6F6] rounded-lg p-2.5">
                    <SearchIcon />
                    <input type="search" placeholder="Search" className="ff_assistant border-none outline-none w-full placeholder:text-[#B3B3B3]" />
                </div>
                <Separator className="border-t border-[#E5E5E5] my-2 lg:my-6" />

                {categories.map((group, i) => (
                    <div key={i}>
                        <h4 className="ff_assistant font-light text-xs text-[#0D0D0D] mb-2">{group.title}</h4>
                        <ul className="space-y-2 text-sm">
                            {group.items.map((item, j) => {
                                const isActive = activeTab === item

                                return (
                                    <li
                                        key={j}
                                        onClick={() => setActiveTab(item)}
                                        className={`ff_assistant font-semibold text-xs leading-6 px-3 py-2 rounded cursor-pointer transition
                                        ${isActive
                                                ? "text-white bg-linear-to-r from-[#85613F] to-[#C29B72]"
                                                : "hover:text-white hover:bg-linear-to-r hover:from-[#85613F] hover:to-[#C29B72]"
                                            }
                                    `}
                                    >
                                        {item}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ))}
           </div>
        </div>
    )
}

export default ProductSidebar
