import { useState } from "react"
import { InputField } from "./InvestmentInputs"

const FDSTPCalculatorSection = ({
    heading,
    inputs,
    summaryLeft,
    summaryRight,
    table
}) => {
    const [amount, setAmount] = useState(5000)
    const [months, setMonths] = useState(10)
    const [liquid, setLiquid] = useState(12)
    const [equity, setEquity] = useState(12)

    return (
        <section className="bg-white py-16 rounded-xl shadow-sm">
            <div className="custom_container px-5 mx-auto">

                <h2 className="ff_assistant text-[17.3px] font-semibold leading-7 mb-4 xl:mb-8">{heading}</h2>

                <div className="grid lg:grid-cols-2 gap-10">

                    {/* LEFT INPUTS */}
                    <div className="space-y-6">
                        <InputField label={inputs.amountLabel} prefix="₹" value={amount} onChange={setAmount} />
                        <InputField label={inputs.tenureLabel} prefix="⌛" value={months} onChange={setMonths} />
                        <InputField label={inputs.liquidReturnLabel} prefix="%" value={liquid} onChange={setLiquid} />
                        <InputField label={inputs.equityReturnLabel} prefix="%" value={equity} onChange={setEquity} />
                    </div>

                    {/* RIGHT TABLE */}
                    <div className="border border-[#1314154D] rounded-xl overflow-hidden pb-0! p-3 xl:p-6">
                        <table className="w-full text-sm">
                            <thead className=" text-left border-b border-[#1314154D]">
                                <tr>
                                    {table.headers.map((h, i) => (
                                        <th key={i} className="px-4 text-sm font-medium leading-6">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {table.rows.map((row, i) => (
                                    <tr key={i} className="">
                                        <td className="p-4 text-xs font-normal leading-6">{row.month}</td>
                                        <td className="p-4 text-xs font-normal leading-6">{row.balance}</td>
                                        <td className="p-4 text-xs font-normal leading-6">{row.liquid}</td>
                                        <td className="p-4 text-xs font-normal leading-6">{row.equity}</td>
                                        <td className="p-4 text-xs font-normal leading-6">{row.future}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* BOTTOM SUMMARY */}
                <div className="grid lg:grid-cols-2 gap-6 mt-10 justify-center">

                    <div className="gradient_border rounded-xl p-6 flex justify-between text-center">
                        {summaryLeft.map((item, i) => (
                            <div key={i} className="text-center w-full">
                                <p className="ff_assistant text-xl xl:text-2xl leading-7 text-black font-bold">{item.value}</p>
                                <p className="ff_assistant text-xs font-semibold leading-5 text-black mt-0.5">{item.label}</p>
                            </div>
                        ))}
                    </div>

                    <div className="gradient_border rounded-xl p-6 flex justify-between text-center">
                        {summaryRight.map((item, i) => (
                            <div key={i} className="text-center w-full">
                                <p className="ff_assistant text-xl xl:text-2xl leading-7 text-black font-bold">{item.value}</p>
                                <p className="ff_assistant text-xs font-semibold leading-5 text-black mt-0.5">{item.label}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}

export default FDSTPCalculatorSection
