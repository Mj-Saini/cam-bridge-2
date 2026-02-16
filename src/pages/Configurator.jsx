



import { useState } from "react"
import { ExploreProductIcon, FilterIcon, GrowthIcon } from "../components/common/Icons"
import ChartSection from "../components/configuratorpage/ChartSection"
import HorizonPlan from "../components/configuratorpage/HorizonPlan"
import SidebarInputs from "../components/configuratorpage/SidebarInputs"
import SummaryCards from "../components/configuratorpage/SummaryCards"
import CommonBtn from "../components/common/CommonBtn"
import { configuratorFaqData, configuratorNewLetterData, retirementStrategyData, summaryMap } from "../components/common/Helper"
import CorpusProjectionChart from "../components/configuratorpage/CorpusProjectionChart"
import RiskMeterCard from "../components/configuratorpage/RiskMeterCard"
import RecommendationCard from "../components/configuratorpage/RecommendationCard"
import NewsLetter from "../components/common/NewsLetter"
import Faqs from "../components/common/Faqs"
import Breadcrumb from "../components/common/Breadcrumb"

const tabs = [
    { id: "strategy", label: "Choose Your Strategy" },
    { id: "goal", label: "Plan Your Goal" },
    { id: "calculator", label: "Retirement Corpus Calculator" },
]
const Configurator = () => {
    const [mode, setMode] = useState("calculator") // strategy | goal | calculator

    /* ================= MODE BASED DATA ================= */
    const chartDataMap = {
        strategy: [
            { year: "2025", value: 0.8 },
            { year: "2053", value: 2.1 },
            { year: "2073", value: 4.2 },
        ],
        goal: [
            { year: "2025", value: 0.6 },
            { year: "2053", value: 1.8 },
            { year: "2073", value: 3.2 },
        ],
        calculator: [
            { year: "2025", value: 0.5 },
            { year: "2053", value: 1.4 },
            { year: "2073", value: 3.5 },
        ],
    }

    const newLetter = configuratorNewLetterData?.map((obj) =>obj)
    const faqs = configuratorFaqData?.map((obj) =>obj)


    return (
        <div className="bg-[#FBF7F4] py-24 xl:py-40">
            <div className="custom_container px-5 mx-auto">

                {/* Breadcrumb */}
                <div className="mb-4 xl:mb-8 mt-5">
                    <Breadcrumb path=" Life Plans / Retire Confident / Retirement Corpus Plan" />
              </div>
               
                  <div className="flex items-center justify-end">
                              
                                <button className=" xl:hidden flex gap-2 items-center font-semibold text-sm text_gradient">Filter <FilterIcon/></button>
                            </div>

                {/* FLEX LAYOUT */}
                <div className="flex flex-col xl:flex-row gap-6">

                    {/* LEFT PANEL */}
                    <div className="w-full xl:w-[24%] hidden xl:flex">
                        <SidebarInputs />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="w-full xl:w-[76%] flex flex-col gap-6">
                        {/* 🔥 TOP MODE BUTTONS */}
                        <div className="flex flex-wrap justify-around xl:mt-8 ">
                                {tabs.map((tab) => (
                                    <div key={tab.id} className="w-full md:w-1/3 px-2 mt-4 xl:mt-0">
                                        <div className="flex items-center justify-center">
                                            <CommonBtn

                                                label={tab.label}
                                                variant="transparent"
                                                active={mode === tab.id}
                                                onClick={() => setMode(tab.id)}
                                                className=" py-3 lg:py-4 text-base lg:text-lg xl:text-xl border-none leading-[100%] font-medium rounded! w-full flex justify-center text-black" />
                                    </div>

                            </div>
                                ))}
                        </div>

                        <div className="bg-white rounded border border-[#E6E6E6] py-3 xl:py-6 px-4 lg:px-8">

                     
                        <ChartSection data={chartDataMap[mode]} />
                            <SummaryCards data={summaryMap[mode]} />
                        </div>
                        <HorizonPlan mode={mode} />
                        <div>
                            <h3 className="text-xl xl:text-2xl font-medium mb-2">
                                My Retirement Plan Strategy
                            </h3>
                            <div className="bg-white gradient_border rounded p-4 xl:p-8 flex flex-col">
                                {retirementStrategyData.map((item, i,arr) => {
                                    return (
                                        <div key={i}
                                            className={`flex gap-3 w-full ${i === arr.length - 1
                                                    ? ""
                                                    : "border-b-[0.4px] border-[#CDCDCD] pb-4 xl:pb-8 mb-4 xl:mb-8"
                                                }`}
                                        >
                                            {item.icon}
                                            <div className="flex flex-col gap-2 xl:gap-4">
                                                <h3 className="text-base xl:text-2xl font-semibold text_gradient">{item.heading}</h3>
                                                <p className="ff_assistant text-sm xl:text-2xl font-normal">
                                                    {item.para}
                                                </p>
                                            </div>
                                        </div>
                                  )
                               })}
                            </div>
                        </div>
                            <div className="grid xl:grid-cols-3 gap-6">
                                {/* Left big chart */}
                                <div className="xl:col-span-2">
                                    <CorpusProjectionChart />
                                </div>

                                {/* Right side stacked cards */}
                                <div className="flex flex-col gap-6">
                                <RiskMeterCard />
                                <p className="ff_assistant text-xs font-normal flex md:hidden -mt-3">Note: All projections are based on historical averages. <span className="text-[#097EEB]">Learn More</span></p>
                                    <RecommendationCard />
                            </div> 
                        </div>

                        <div className="flex flex-col gap-6">
                            <NewsLetter pdfBanner={newLetter} boxStyling='bg-[#211E42]'/>
                            <Faqs faqSection={faqs} />
                        </div>
                    
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Configurator
