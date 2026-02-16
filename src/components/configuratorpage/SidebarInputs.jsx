import React from "react"
import CommonBtn from "../common/CommonBtn"

/* 🔹 Reusable Input Component */
const InputBox = ({ label, value, showSlider = false, helperText }) => {
    return (
        <div className="mb-2 xl:mb-4 space-y-1">
            {/* Label */}
            <p className="ff_assistant font-light text-base text-[#0D0D0D]">{label}</p>

            {/* Input */}
            <input
                type="text"
                defaultValue={value}
                className="w-full border border-[#1314154D] rounded px-2.5 py-2 xl:py-3 text-[#013E99] text-lg xl:text-2xl font-normal outline-none"
            />

            {/* Slider (only when required) */}
            {showSlider && (
                <>
                    <input
                        type="range"
                        className="w-full mt-3 custom-range"
                    />
                    {helperText && (
                        <p className="ff_assistant text-xs leading-6 font-normal text-[#6B6B6B] mt-3">
                            {helperText}
                        </p>
                    )}
                </>
            )}
        </div>
    )
}

/* 🔹 Sidebar */
const SidebarInputs = () => {

    const inputFields = [
        { label: "My Age is", value: "32 yrs" },

        { label: "I want to retire at the age", value: "60 yrs" },

        { label: "My retirement funds must last", value: "80 yrs" },

        {
            label: "My current monthly expense",
            value: "50,000 ₹",
            showSlider: true,
            helperText: "Don't include EMIs and child's education expenses"
        },

        {
            label: "My existing savings",
            value: "50,000 ₹",
            showSlider: true,
            helperText: "Expected to grow by 8% each year"
        },

        {
            label: "Monthly income post retirement",
            value: "50,000 ₹",
            showSlider: true,
            helperText: "Expected income from other sources"
        },
    ]

    return (
        <div className="bg-white p-4 xl:p-8 rounded-lg border border-[#E6E6E6] space-y-6 shadow-sm">

            {/* Heading */}
            <h2 className="ff_assistant font-semibold text-lg xl:text-xl border-b border-[#E5E5E5] pb-3 xl:pb-6 mb-3 xl:mb-6">
                Retirement Corpus Calculator
            </h2>

            {/* Dynamic Inputs */}
            {inputFields.map((field, i) => (
                <InputBox
                    key={i}
                    label={field.label}
                    value={field.value}
                    showSlider={field.showSlider}
                    helperText={field.helperText}
                />
            ))}

            {/* Button */}
            <CommonBtn label=' Save & View Results' to="/" className="rounded py-3 w-full flex justify-center" />
            

        </div>
    )
}

export default SidebarInputs
