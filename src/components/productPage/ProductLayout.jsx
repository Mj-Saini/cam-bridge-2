import { useState } from "react"
import Breadcrumb from "../common/Breadcrumb"
import Faqs from "../common/Faqs"
import { configuratorFaqData } from "../common/Helper"
import ProductContent from "./ProductContent"
import ProductSidebar from "./ProductSidebar"




const ProductLayout = ({
    categories,
    intro,
    exploreStrip,
    journeyStrip,
    resources,
    recommended,
}) => {
    const [activeTab, setActiveTab] = useState(null)
    const [showSidebar, setShowSidebar] = useState(false)
    const faqsData = configuratorFaqData?.map((obj) => obj)
    return (
        <section className="bg-[#FAF7F2] py-10">
            <div className="custom_container px-5 mx-auto">

                <div className="flex items-center gap-3  mb-8 ">
                    <div
                        onClick={() => setShowSidebar(prev => !prev)}
                        className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center cursor-pointer z-50"
                    >
                        <span
                            className={`absolute w-6 h-0.5 bg-black transition-all duration-300
        ${showSidebar ? "rotate-45" : "-translate-y-2"}`}
                        />
                        <span
                            className={`absolute w-6 h-0.5 bg-black transition-all duration-300
        ${showSidebar ? "opacity-0" : ""}`}
                        />
                        <span
                            className={`absolute w-6 h-0.5 bg-black transition-all duration-300
        ${showSidebar ? "-rotate-45" : "translate-y-2"}`}
                        />
                    </div>

                    <Breadcrumb path="Explore Products" />
                </div>

            
                <div className="flex flex-col lg:flex-row gap-6">

                    {/* DESKTOP SIDEBAR */}
                    <div className="hidden lg:block lg:w-[22%]">
                        <ProductSidebar
                            categories={categories}
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                        />
                    </div>

                    {/* RIGHT */}
                    <div className="w-full lg:w-[78%]">
                        <ProductContent
                            intro={intro}
                            exploreStrip={exploreStrip}
                            journeyStrip={journeyStrip}
                            resources={resources}
                            recommended={recommended}
                        />
                        <Faqs faqSection={faqsData} />
                    </div>
                </div>
            </div>

            {/* 🔥 MOBILE DRAWER SIDEBAR */}
            {showSidebar && (
                <div className="fixed inset-0 z-50 flex">
                    {/* Overlay */}
                    <div
                        className="bg-black/40 w-full"
                        onClick={() => setShowSidebar(false)}
                    />

                    {/* Drawer */}
                    <div className=" max-w-[320px] w-100 bg-white h-full overflow-y-auto p-4">
                        <button
                            onClick={() => setShowSidebar(false)}
                            className="mb-4 text-sm font-semibold"
                        >
                            Close ✕
                        </button>

                        <ProductSidebar
                            categories={categories}
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                        />
                    </div>
                </div>
            )}
        </section>
    )
}
export default ProductLayout