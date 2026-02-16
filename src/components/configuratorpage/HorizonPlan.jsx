import { useState } from "react"
import GaugeMeter from "./GaugeMeter"

const plans = [
    { id: "conservative", label: "Conservative",  value: 25 },
    { id: "balanced", label: "Balanced", desc: "Understand different fund types with clear, concise explanations", value: 55 },
    { id: "aggressive", label: "Aggressive", value: 75 }, 
]

const HorizonPlan = () => {
    const [active, setActive] = useState("balanced")
    const current = plans.find((p) => p.id === active)

  

    return (
        <div className="bg-white gradient_border rounded p-3 xl:p-8 flex flex-col xl:flex-row justify-between gap-8">

            {/* ================= LEFT ================= */}
            <div className="flex-1">

                <h3 className="text-xl xl:text-2xl font-normal mb-2">
                    My Retirement Plan Horizon
                </h3>

                <p className="ff_assistant font-normal text-base text-black mb-6 xl:mb-10">
                    Invest with a Purpose. No more guessing. We help you find the right mutual fund by focusing on what matters to you.
                </p>

                <div className="xl:hidden block">
                    <GaugeMeter value={current.value} label={current.label} progressBar='#097EEB' />
                </div>

                {/* ===== Tabs (TOP BORDER ACTIVE) ===== */}
                <div className="flex border-t-4 border-[#B3B3B3] mt-6">
                    {plans.map((plan) => (
                      
                        <div
                            key={plan.id}
                            onClick={() => setActive(plan.id)}
                            className={`relative flex-1 py-3 text-base text-black font-bold transition-all
                                ${active === plan.id ? "text-black" : ""}
                                `}
                        >
                            <h2 className="text-center"> {plan.label}</h2>

                            <p className="text-center font-medium text-xs mt-2.5 leading-5.25">{plan.desc}</p>
                            {/* Gradient Top Border */}
                            {active === plan.id && (
                                <span className="absolute -top-1.5 left-0 w-full h-2 bg-[linear-gradient(269.81deg,#C18A34,#F2D24E)]"></span>
                            )}
                        </div>

                    ))}
                </div>

            </div>

            {/* ================= RIGHT GAUGE ================= */}
            <div className="hidden xl:block">
                <GaugeMeter value={current.value} label={current.label} progressBar='#097EEB' />
           </div>

        </div>
    )
}

export default HorizonPlan
