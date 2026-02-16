import { useState } from "react"
import RangeSlider from "./common/RangeSlider" 

const TaxSavingCalculatorSection = ({ heading, sliders, result }) => {
    const [values, setValues] = useState({
        income: 580000,
        investment80c: '20 years'
    })

    const handleChange = (key, val) => {
        setValues((prev) => ({ ...prev, [key]: val }))
    }

    // Dummy tax logic (replace with real later)
    const taxableIncome = result.incomeLable

    return (
        <section className="bg-white py-16">
            <div className="custom_container px-5 mx-auto">

                {/* Heading */}
                <h2 className="ff_assistant text-[17.3px] font-semibold leading-7 mb-4 xl:mb-8">{heading}</h2>

                <div className="grid lg:grid-cols-2 gap-6 xl:gap-12 items-center">

                    {/* LEFT — SLIDERS */}
                    <div className="space-y-6 xl:space-y-12">
                        {sliders.map((slider, i) => (
                            <RangeSlider
                                key={i}
                                label={slider.label}
                                value={values[slider.key]}
                                min={slider.min}
                                max={slider.max}
                                step={slider.step}
                                suffix=""
                                onChange={(val) => handleChange(slider.key, val)}
                                className="border! border-[#1314154D]! rounded-lg"
                            />
                        ))}
                    </div>

                    {/* RIGHT — RESULT BOX */}
                    <div className="gradient_border rounded-lg px-4 py-4.5 text-center">
                        <h3 className="ff_assistant text-xl xl:text-2xl font-bold text-[#097EEB] mb-1 leading-7">
                             {taxableIncome.toLocaleString()}
                        </h3>

                        <p className="ff_assistant text-xs font-normal mb-4 leading-5">
                            {result.taxableIncomeLabel}
                        </p>

                        <p className="ff_assistant text-sm font-normal leading-5">
                            {result.message}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TaxSavingCalculatorSection
