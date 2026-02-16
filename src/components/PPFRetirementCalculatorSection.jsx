import { useState } from "react"
import RangeSlider from "./common/RangeSlider"
import { InputField } from "./InvestmentInputs"
import PPFDonutChart from "./PPFDonutChart"

const PPFRetirementCalculatorSection = ({
    heading,
    tabs,
    inputs,
    contributionTitle,
    contributionStats,
    retirementTitle,
    retirementStats
}) => {

    const [values, setValues] = useState({
        investment: 5000,
        age: 60,
        expectedReturn: 22,
        annuityPurchase: 40,
        annuityReturn: 24,
        annuityPeriod: 20
    })

    const handleChange = (key, val) => {
        setValues(prev => ({ ...prev, [key]: val }))
    }

    return (
        <section className="bg-white py-16">
            <div className="custom_container px-5 mx-auto">

                {/* Heading */}
                <h2 className="ff_assistant text-[17.3px] font-semibold leading-7 mb-4 xl:mb-8">{heading}</h2>

                {/* Tabs */}
                <div className="flex gap-12 text-base font-medium leading-7 mb-6">
                    {tabs.map((tab, i) => <span key={i}>{tab}</span>)}
                </div>

                {/* Inputs Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12 pb-3">
                    {inputs.map((input, i) => {
                        if (input.type === "number") {
                            return (
                                <InputField
                                    key={i}
                                    label={input.label}
                                    prefix={input.prefix}
                                    value={values[input.key]}
                                    onChange={(val) => handleChange(input.key, val)}
                                />
                            )
                        }

                        return (
                            <RangeSlider
                                key={i}
                                label={input.label}
                                value={values[input.key]}
                                min={input.min}
                                max={input.max}
                                suffix={input.suffix}
                                onChange={(val) => handleChange(input.key, val)}
                                className="border! border-[#1314154D]! rounded-lg"
                            />
                        )
                    })}
                </div>

            

                <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-4 lg:gap-8 items-center mb-10">
                    <PPFDonutChart />

                    <div>
                        {/* Contribution Section */}
                        <h3 className="ff_assistant text-[17.3px] font-semibold leading-7 mb-1">{contributionTitle}</h3>
                        <div className="gradient_border rounded-lg p-6 grid grid-cols-2 gap-8">
                          
                            {contributionStats.map((stat, i) => (
                                <div key={i} className="text-center">
                                    <p className="ff_assistant text-xl xl:text-2xl leading-7 text-black font-bold">{stat.value}</p>
                                    <p className="ff_assistant text-xs font-semibold leading-5 text-black mt-0.5">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                        {/* Retirement Section */}
                        <h3 className="ff_assistant text-[17.3px] font-semibold leading-7 mb-1 mt-4 xl:mt-8">{retirementTitle}</h3>

                        <div className="gradient_border rounded-lg p-6 grid md:grid-cols-2 gap-8">
                            {retirementStats.map((stat, i) => (
                                <div key={i} className="text-center">
                                    <p className="ff_assistant text-xl xl:text-2xl leading-7 text-black font-bold">{stat.value}</p>
                                    <p className="ff_assistant text-xs font-semibold leading-5 text-black mt-0.5">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                   </div>
                </div>

                

            </div>
        </section>
    )
}

export default PPFRetirementCalculatorSection
