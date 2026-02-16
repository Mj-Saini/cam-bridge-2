import { useState } from "react"
import RangeSlider from "./common/RangeSlider"

const PPFQuickCalculatorSection = ({
    heading,
    fields,
    defaults,
    stats,
    maturity
}) => {
    const [investment, setInvestment] = useState(defaults.investment)
    const [years, setYears] = useState(defaults.years)

    return (
        <section className="bg-white py-14 rounded-xl shadow-sm">
            <div className="custom_container px-5 mx-auto">

                <h2 className="ff_assistant text-[17.3px] font-semibold leading-7 mb-4 xl:mb-8">{heading}</h2>

                <div className="grid lg:grid-cols-2 gap-10 items-center">

                    {/* LEFT SIDE */}
                    <div className="space-y-6">

                        <RangeSlider
                            label={fields.investmentLabel}
                            value={investment}
                            min={1000}
                            max={150000}
                            step={1000}
                            onChange={setInvestment}
                            suffix=""
                        />

                        <div className="flex justify-between text-sm text-[#6D6D6D]">
                            <span>{fields.interestLabel}</span>
                            <span className="font-semibold text-black">{defaults.interest}%</span>
                        </div>

                        <RangeSlider
                            label={fields.durationLabel}
                            value={years}
                            min={1}
                            max={30}
                            onChange={setYears}
                            suffix="years"
                        />

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="space-y-6">

                        <div className="flex justify-between text-center">
                            {stats.map((item, i) => (
                                <div key={i}>
                                    <p className="ff_assistant text-xl xl:text-2xl leading-7 text-black font-bold">{item.value}</p>
                                    <p className="ff_assistant text-xs font-semibold leading-5 text-black mt-0.5">{item.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="gradient_border rounded-xl p-6 text-center">
                            <p className="ff_assistant text-xl xl:text-2xl leading-7 text-black font-bold">{maturity.value}</p>
                            <p className="ff_assistant text-xs font-semibold leading-5 text-black mt-0.5">{maturity.label}</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default PPFQuickCalculatorSection
