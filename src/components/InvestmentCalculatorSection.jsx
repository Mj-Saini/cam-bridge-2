import { useEffect, useState } from "react"
import InvestmentBarChart from "./InvestmentBarChart"
import InvestmentSummary from "./InvestmentSummary"
import InvestmentInputs from "./InvestmentInputs"




const InvestmentCalculatorSection = ({
    heading,
    summaryHeading,
    summaryCards,
    inputs,
    chart,
}) => {
    const [monthly, setMonthly] = useState(inputs.monthlyInvestment)
    const [returnRate, setReturnRate] = useState(inputs.annualReturn)
    const [years, setYears] = useState(inputs.years)

    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768)
        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    return (
        <section className="bg-white py-14 xl:py-20">
            <div className="custom_container px-5 mx-auto space-y-12">

                {/* ===== CHART ===== */}
                <div>
                    <h2 className="ff_assistant text-base xl:text-lg font-semibold text-black mb-4 xl:mb-8 leading-8">{heading}</h2>
                    <InvestmentBarChart data={chart}
                        xPadding={isMobile ? { left: 0, right: 0 } : { left: 300, right: 300 }} />
                </div>

                {/* ===== SUMMARY ===== */}
                <InvestmentSummary heading={summaryHeading} cards={summaryCards} />

                {/* ===== INPUTS ===== */}
                <InvestmentInputs
                    monthly={monthly}
                    setMonthly={setMonthly}
                    returnRate={returnRate}
                    setReturnRate={setReturnRate}
                    years={years}
                    setYears={setYears}

                />

            </div>
        </section>
    )
}

export default InvestmentCalculatorSection
