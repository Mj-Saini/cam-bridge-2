import { useState } from "react"
import FDChart from "./FDChart"
import { InputField } from "./InvestmentInputs"

const FDCalculatorSection = ({
    heading,
    tabs,
    fields,
    resultText,
    interestText,
    note
}) => {
    const [amount, setAmount] = useState(5000)
    const [years, setYears] = useState(10)
    const [rate, setRate] = useState(12)
    const [compounding, setCompounding] = useState("Half Yearly")

    // Simple FD formula
    const maturity = amount * Math.pow(1 + rate / 100, years)
    const interest = maturity - amount

    return (
        <section className="bg-white py-14 xl:py-20 rounded-xl shadow-sm">
            <div className="custom_container px-5 mx-auto">

                <div className="flex flex-wrap justify-between items-center mb-4 xl:mb-8">
                    {/* Heading */}
                    <div className="w-full lg:w-7/12">
                        <h2 className="text-black text-base xl:text-[17.3px] leading-7 font-semibold  mb-4 xl:mb-8">{heading}</h2>

                       
                        {/* Tabs */}
                        <div className="flex gap-10 text-base font-medium leading-7 mb-6">
                            {tabs.map((tab, i) => (
                                <span key={i} className="cursor-pointer">{tab}</span>
                            ))}
                            </div>
                   
                    </div>
                    {/* Result */}
                    <div className="w-full lg:w-4/12 mb-6">
                        <div className="flex flex-col gap-2">
                            <p className="ff_assistant font-normal text-sm text-black">
                                {resultText.replace("{years}", years)}
                            </p>
                            <h3 className="text-xl xl:text-2xl font-bold text-[#135530]">
                                ₹{maturity.toLocaleString()}
                            </h3>
                            <p className="ff_assistant font-semibold text-xl xl:text-2xl text-black">
                                {interestText.replace("{interest}", interest.toLocaleString())}
                            </p>
                        </div>
                    </div>
              </div>

                {/* Inputs */}
                 <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <InputField label={fields.amountLabel} prefix="₹" value={amount} set={setAmount} />
                    <InputField label={fields.durationLabel} value={years} set={setYears} />
                    <InputField label={fields.rateLabel} prefix="%" value={rate} set={setRate} />

                    <div>
                        <label className="ff_assistant text-sm text-[#6D6D6D] font-semibold leading-5 block mb-2 xl:mb-4">{fields.compoundingLabel}</label>
                        <select
                            value={compounding}
                            onChange={(e) => setCompounding(e.target.value)}
                            className="w-full border border-[#E0E0E0] rounded-lg flex items-center gap-2 focus-within:ring-2 ring-[#013E99] px-3 py-2 xl:py-4"
                        >
                            {fields.compoundingOptions.map((o, i) => (
                                <option key={i}>{o}</option>
                            ))}
                        </select>
                    </div>
                </div> 

              

               

                {/* Chart */}
                <FDChart amount={amount} rate={rate} years={years} />

                {/* Note */}
                <p className="text-xs text-[#444647] font-normal text-center mt-4 xl:mt-8">{note} <span className="text-[#097EEB]">Learn More</span></p>

            </div>
        </section>
    )
}



export default FDCalculatorSection
