/* eslint-disable react-hooks/immutability */
import { useState } from "react"
import FilterSidebar from "./FilterSidebar"
import FundList from "./FundList"
import RightInfoPanel from "./RightInfoPanel"
import Breadcrumb from "../common/Breadcrumb"

const ProductListLayout = ({ filters, funds, resources, recommended, faqs }) => {
    const [showSidebar, setShowSidebar] = useState(false)

    if (showSidebar) {
        document.body.style.overflow = "hidden"
    } else {
        document.body.style.overflow = "auto"
    }

    return (
        <section className="bg-[#FAF7F2] py-10">
            
            <div className="custom_container px-5 mx-auto ">
                <div className="flex items-center gap-3  mb-8 ">
                

                    <Breadcrumb path="Explore Products" />
                </div>
             
                <div className="relative">

                    {/* ===== MOBILE OVERLAY ===== */}
                    {showSidebar && (
                        <div
                            onClick={() => setShowSidebar(false)}
                            className="fixed inset-0 bg-black/40 z-40 xl:hidden backdrop-blur-2xl"
                        />
                    )}

                    <div className="grid xl:grid-cols-[280px_1fr_320px] gap-6">

                        {/* ===== SIDEBAR ===== */}
                        <div
                            className={` fixed xl:static bottom-0 left-0 w-full xl:w-auto h-[85vh] xl:h-auto bg-white xl:bg-transparent z-50 xl:z-auto rounded-t-2xl xl:rounded-none shadow-2xl xl:shadow-none transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showSidebar ? "translate-y-0" : "translate-y-full"}   xl:translate-y-0 overflow-y-auto`}
                        >
                            <div className="p-4 xl:p-0 rounded-t-xl bg-white">
                                <FilterSidebar filters={filters} setShowSidebar={setShowSidebar} />
                            </div>
                        </div>

                        {/* ===== FUND LIST ===== */}
                        <FundList funds={funds} setShowSidebar={setShowSidebar} />

                 
                        <div className="hidden md:block">
                            <RightInfoPanel
                                resources={resources}
                                recommended={recommended}
                                faqs={faqs}
                            />
                           </div>

                    </div>
                </div>

            </div>
        </section>
    )
}
export default ProductListLayout
