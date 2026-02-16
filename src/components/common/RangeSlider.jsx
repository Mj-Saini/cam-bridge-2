const RangeSlider = ({
    label,
    value,
    min,
    max,
    step = 1,
    suffix = "",
    onChange,
    className
}) => {
    return (
        <div className="w-full">
            {/* Label Row */}
            <div className="flex justify-between mb-4 text-[#6D6D6D]">
                <span className="ff_assistant text-[13px] text-[#6D6D6D] font-semibold">{label}</span>
                <span><span className={`text-[13px] text-black font-normal py-1 px-2.5 whitespace-nowrap ${className}`}>
                    {value} {suffix}
                </span></span>
            </div>

            {/* Slider */}
            <div className="relative">
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-full appearance-none bg-transparent range_slider"
                />
            </div>
        </div>
    )
}

export default RangeSlider
