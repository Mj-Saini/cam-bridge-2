import { useState } from "react"
import InvestmentBarChart from "./InvestmentBarChart"
import InvestmentSummary from "./InvestmentSummary"

const InputField = ({ label, prefix, value, onChange, icon }) => {
    return (
        <div>
            <label className="ff_assistant text-sm text-[#6D6D6D] font-semibold leading-5 block mb-2 xl:mb-4">
                {label}
            </label>
            <div className="border border-[#E0E0E0] rounded-lg px-2 flex items-center gap-2 focus-within:ring-2 ring-[#013E99]">
                {icon}
                {prefix && <span className="text-gray-500">{prefix}</span>}
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full outline-none py-2 xl:py-4"
                />
            </div>
        </div>
    )
}

const LumpsumCalculatorSection = ({
    heading,
    tabs,
    inputs,
    chart,
    summaryHeading,
    summaryCards
}) => {

    const [activeTab, setActiveTab] = useState(0)
    const [amount, setAmount] = useState(inputs.investmentAmount)
    const [years, setYears] = useState(inputs.years)
    const [returnRate, setReturnRate] = useState(inputs.expectedReturn)

    return (
        <section className="bg-white py-14 xl:py-20">
            <div className="custom_container px-5 mx-auto space-y-10">

                {/* Heading */}
                <h2 className="ff_assistant text-base xl:text-lg font-semibold text-black mb-4 xl:mb-8 leading-8">{heading}</h2>

                {/* Tabs */}
                <div className="flex gap-10 border-b border-gray-200 pb-2">
                    {tabs.map((tab, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveTab(i)}
                            className={`font-normal text-base leading-7 text-black ${activeTab === i ? "" : "text-gray-400"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Inputs */}
                <div className="grid md:grid-cols-3 gap-6">
                    <InputField
                        label="Investment amount"
                        prefix="₹"
                        value={amount}
                        onChange={setAmount}
                    />

                    <InputField
                        label="Period"
                        value={years}
                        onChange={setYears}
                        icon={<span>⏳</span>}
                    />

                    <InputField
                        label="Expected Returns"
                        prefix="%"
                        value={returnRate}
                        onChange={setReturnRate}
                    />
                </div>

                {/* Reused Chart */}
                <InvestmentBarChart data={chart} />

                <p className="text-center text-sm text-gray-500">
                    The graph shows the potential growth of your lumpsum investment.
                </p>

                {/* Reused Summary */}
                <InvestmentSummary heading={summaryHeading} cards={summaryCards} />

            </div>
        </section>
    )
}

export default LumpsumCalculatorSection
