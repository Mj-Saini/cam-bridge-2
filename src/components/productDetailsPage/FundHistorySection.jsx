import { useState } from "react"
import FundHistoryChart from "./FundHistoryChart"

const FundHistorySection = ({
    title,
    ranges,
    activeRange,
    chartData,
    legend
}) => {
    const [range, setRange] = useState(activeRange)

    return (
        <section className="bg-[#FAF7F2] py-14">
            <div className="custom_container px-5 mx-auto">

                {/* TITLE */}
                <h2 className="text-2xl md:text-3xl xl:text-[40px] font-semibold text_gradient mb-5 xl:mb-11">
                    {title}
                </h2>

                {/* CHART */}
                <FundHistoryChart data={chartData[range]} legend={legend} />

                {/* RANGE SWITCH */}
                <div className="flex justify-center my-2 xl:my-4">
                    <div className="bg-[#ECECEC] rounded-lg p-1 flex gap-1">
                        {ranges.map(r => (
                            <button
                                key={r}
                                onClick={() => setRange(r)}
                                className={`px-6 xl:px-10 py-2 xl:py-4 text-xs font-normal ff_assistant rounded transition
                  ${range === r
                                    ? "bg-[#013E99] text-white shadow"
                                        : "bg-[#E5E5E5] text-black"
                                    }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                {/* LEGEND */}
                <div className="flex justify-center gap-6">
                    {legend.map((l, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <span className="font-normal text-sm text-[#0D0D0D] w-3 h-3 rounded-full" style={{ background: l.color }} />
                            {l.label}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default FundHistorySection
