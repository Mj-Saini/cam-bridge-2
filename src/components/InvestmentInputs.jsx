export const InputField = ({ label, prefix, value, onChange }) => {
    return (
        <div className="w-full">
            <label className="ff_assistant text-sm text-[#6D6D6D] font-semibold leading-5 block mb-2 xl:mb-4">
                {label}
            </label>
            <div className="border border-[#E0E0E0] rounded-lg px-2 flex items-center gap-2 focus-within:ring-2 ring-[#013E99]">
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

const InvestmentInputs = ({ monthly, setMonthly, returnRate, setReturnRate, years, setYears }) => {
    return (
        <div className="grid md:grid-cols-3 gap-6 mt-4 xl:mt-8">
            <InputField
                label="Monthly Investment Amount"
                prefix="₹"
                value={monthly}
                onChange={setMonthly}
            />
            <InputField
                label="Expected Annual Return (%)"
                prefix="%"
                value={returnRate}
                onChange={setReturnRate}
            />
            <InputField
                label="Time Period (Years)"
                value={years}
                onChange={setYears}
            />
        </div>
    )
}

export default InvestmentInputs
