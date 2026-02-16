import { useState } from "react"
import InvestmentAreaChart from "./InvestmentAreaChart"
import { InputField } from "./InvestmentInputs"
import RangeSlider from "./common/RangeSlider"

const RDCalculatorSection = ({ heading, inputs, summary, chart, disclaimer }) => {
    const [amount, setAmount] = useState(5000)
    const [months, setMonths] = useState(78)
    const [rate, setRate] = useState(4.6)

    return (
        <section className="bg-white py-16 rounded-xl shadow-sm">
            <div className="custom_container px-5 mx-auto">

                <h2 className="text-lg font-semibold mb-6">{heading}</h2>

                <div className="flex flex-col md:flex-row gap-4 xl:gap-8 items-center">
                    <InputField label={inputs.amountLabel} prefix="₹" value={amount} set={setAmount} />
                    {/* RD Terms */}
                    <RangeSlider
                        label={inputs.tenureLabel}
                        value={months}
                        min={6}
                        max={120}
                        step={1}
                        suffix="months"
                        onChange={setMonths}
                    />

                    {/* Interest Rate */}
                    <RangeSlider
                        label={inputs.rateLabel}
                        value={rate}
                        min={1}
                        max={12}
                        step={0.1}
                        suffix="%"
                        onChange={setRate}
                    />
                </div>

                {/* Graph */}
                <InvestmentAreaChart data={chart} />

                {/* Summary */}
                <div className="border rounded-xl p-6 flex justify-between items-center mt-8">
                    <div className="flex flex-col gap-2 items-center w-full">
                        <p className="ff_assistant text-xl xl:text-2xl text-black leading-7 font-bold">{summary.invested}</p>
                        <p className="ff_assistant text-xs text-black leading-5 font-semibold">Total Investment</p>
                    </div>

                    <span className="ff_assistant text-xl xl:text-2xl text-black leading-7 font-bold">+</span>

                    <div className="flex flex-col gap-2 items-center w-full">
                        <p className="ff_assistant text-xl xl:text-2xl text-black leading-7 font-bold">{summary.gain}</p>
                        <p className="ff_assistant text-xs text-black leading-5 font-semibold">Wealth Gained</p>
                    </div>

                    <span className="ff_assistant text-xl xl:text-2xl text-black leading-7 font-bold">=</span>

                    <div className="flex flex-col gap-2 items-center w-full">
                        <p className="ff_assistant text-xl xl:text-2xl text-[#135530] leading-7 font-bold ">{summary.maturity}</p>
                        <p className="ff_assistant text-xs text-black leading-5 font-semibold">Maturity Amount</p>
                    </div>
                </div>
                {/* Note */}
                <p className="text-xs text-[#444647] font-normal text-center mt-3 xl:mt-6">{disclaimer} <span className="text-[#097EEB]">Learn More</span></p>
            </div>
        </section>
    )
}

export default RDCalculatorSection
