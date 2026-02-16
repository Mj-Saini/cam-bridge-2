import { useEffect, useState } from "react"
import CommonBtn from "../common/CommonBtn"
import { DropdownArrow, LockIcon, LockIcon2, ProTipIcon, RightArrowIcon } from "../common/Icons"
import RiskMeterCard from "../configuratorpage/RiskMeterCard"

const RightPanal = ({ data }) => {
    const [value, setValue] = useState(50000)
    
    useEffect(() => {
            const percent = ((value - 1000) / (100000 - 1000)) * 100
            document.documentElement.style.setProperty("--fill", percent + "%")
        }, [value])
    return (
        <div className="space-y-6">

            {/* ================= RISK CARD ================= */}
           
            <div className="flex flex-col gap-6 relative">
                <RiskMeterCard />
                <div className="absolute inset-0 flex flex-col gap-4 items-center justify-center backdrop-blur-[5px]">
                    <LockIcon2 className=" text-[#097EEB]" />
                    <h3 className="text-xl xl:text-2xl text-black font-normal leading-7">Fund Risk Meter</h3>
                    <CommonBtn label='Unlock Now' to="/" className="rounded py-3" />
                </div>
          
            </div> 

            {/* ================= RECOMMENDED FUNDS ================= */}
            <div className="relative bg-white border border-[#A8A8A8] rounded p-4 xl:p-6">

                <h4 className="text-xl xl:text-2xl text-black font-normal mb-4 xl:mb-6">
                    {data.recommendedFunds.title}
                </h4>

                <ul >
                    {data.recommendedFunds.items?.map((fund, i) => (
                        <li key={i} className="py-4 flex items-center justify-between border-b border-[#A8A8A8]">

                            {/* LEFT SIDE */}
                            <div className="flex gap-3 items-center">
                                <img
                                    src={fund.logo}
                                    alt={fund.name}
                                    className="w-10 h-10 rounded"
                                />

                                <div>
                                    <h5 className="text-base xl:text-lg font-normal text-black">
                                        {fund.name}
                                    </h5>
                                    <p className="text-sm text-black">
                                        {fund.returnText}{" "}
                                        <span className="text-[#1A7F37] font-medium">
                                            {fund.returnValue}
                                        </span>
                                    </p>
                                </div>
                            </div>

                            {/* RIGHT ARROW */}
                            <DropdownArrow    className="text-black w-4 h-4" />
                        </li>
                    ))}
                    <div className="absolute inset-0 flex flex-col gap-4 items-center justify-center backdrop-blur-[5px] rounded">
                        <LockIcon2 className=" text-[#097EEB]" />
                        <h3 className="text-xl xl:text-2xl text-black font-normal leading-7">Recommended Funds</h3>
                        <CommonBtn label='Unlock Now' to="/" className="rounded py-3" />
                    </div>
                </ul>

            </div>

            {/* ================= SIP CALCULATOR ================= */}
            <div className="bg-white border border-[#A8A8A8] rounded p-4 xl:p-6 space-y-3 xl:space-x-6">
                <h4 className="text-xl xl:text-2xl text-black font-normal leading-7">Calculator</h4>

                {/* Investment Style */}
                    <h2 className="font-normal text-base text-[#131415] leading-6 mb-2">Investment Style</h2>
                <div className="flex gap-2 text-xs">
                    {data.calculator.styles.map((s, i) => (
                        <button
                            key={i}
                            className={`px-3 py-2.5 w-full font-normal text-base text-black ${s.active ? "bg-[linear-gradient(115.17deg,rgba(133,97,63,0.3)_0%,rgba(194,155,114,0.3)_100%)] border_bottom_gradient" : "bg-[#F3F3F3] border-b-2 border-[#444647]"
                                }`}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>

                {/* Investment Horizon */}
                <div>
                    <div className="flex justify-between items-center text-xs mb-1">
                        <span className="font-normal text-base text-[#131415] leading-6">Investment Horizon</span>
                        <span className="border border-[#1314154D] rounded font-normal text-base text-[#131415] px-2.5 py-1.25">{data.calculator.horizon}</span>
                    </div>
                    <input
                    type="range"
                    min="1000"
                    max="100000"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full gradient-accent mt-2"
                    />
                    <p className="font-medium text-sm text-[#131415] flex items-center gap-2 leading-6 mt-3"><span><ProTipIcon/></span>Pro Tip: 5yrs + horizons help maximise returns</p>
                </div>

                
                {/* Monthly Investment */}
                <div>
                    <p className="font-normal text-base text-[#131415] leading-6">Monthly Investment</p>
                    <input type="text" placeholder="₹ 50,000" className="border-b border-[#131415] pb-1 leading-8 text-lg xl:text-xl outline-none w-full"/>
                    <div className="flex flex-wrap gap-2 mt-4">
                        {data.calculator.amountOptions.map((amt, i) => (
                            <button
                                key={i}
                                className={`px-4 py-2 text-sm font-normal leading-6 rounded-full border ${amt.active ? "bg-[linear-gradient(115.17deg,#85613F,#C29B72)] text-white" : "border border-[#5C5C5C]"
                                    }`}
                            >
                                ₹{amt.value}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results */}
                <div className="text-xs space-y-1 border-t pt-3">
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="font-normal text-base text-[#131415] leading-6">Invested amount</span>
                            <span className="font-normal text-lg text-[#131415] leading-7">₹{data.calculator.result.invested}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="font-normal text-base text-[#131415] leading-6">Est. returns</span>
                            <span className="font-normal text-lg text-[#131415] leading-7">₹{data.calculator.result.returns}</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-between font-semibold text-sm border-t border-[#131415] mt-3 pt-3">
                        <span className="font-normal text-base text-[#131415] leading-6">Total Investment Value</span>
                        <span className="font-normal text-lg xl:text-[22px] text-[#131415] leading-8">₹{data.calculator.result.total}</span>
                    </div>
                </div>

                <CommonBtn label=' Start an SIP' to="/" className="rounded py-4 w-full flex items-center justify-center" />
                
            </div>
        </div>
    )
}


export default RightPanal
