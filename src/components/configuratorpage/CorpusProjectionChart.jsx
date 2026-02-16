const data = [
    { year: "2025", retirement: 0, plan: 0 },
    { year: "2053", retirement: 2.34, plan: 4.2 },
    { year: "2073", retirement: 0, plan: 0 },
]

const CorpusProjectionChart = () => {
    const maxValue = 5
    const chartHeight = 300 // height in pixels

    return (
        <div className="bg-white gradient_border rounded p-4 xl:p-8 flex flex-col">
            <h2 className="text-base xl:text-2xl font-semibold text_gradient">
                Retirement Corpus Projection
            </h2>

            <div className="mt-4 xl:mt-8">
                {/* Y-axis labels and chart */}
                <div className="flex gap-4">
                    {/* Y-axis */}
                    <div className="flex flex-col justify-between text-sm text-gray-600" style={{ height: `${chartHeight}px` }}>
                        {[5, 4, 3, 2, 1, 0].map((tick) => (
                            <div key={tick} className="text-right pr-2">
                                {tick === 0 ? "0" : `${tick} Cr`}
                            </div>
                        ))}
                    </div>

                    {/* Chart area */}
                    <div className="flex-1">
                        {/* Grid lines */}
                        <div className="relative border-b border-gray-300" style={{ height: `${chartHeight}px` }}>
                            {[0, 1, 2, 3, 4, 5].map((tick) => (
                                <div
                                    key={tick}
                                    className="absolute w-full border-t border-[#999999]"
                                    style={{ bottom: `${(tick / maxValue) * 100}%` }}
                                />
                            ))}

                            {/* Bars */}
                            <div className="absolute inset-0 flex items-end justify-around px-8">
                                {data.map((item, idx) => (
                                    <div key={idx} className="flex flex-col items-center gap-2">
                                        {/* Bar group */}
                                        <div className="flex gap-4 items-end">
                                            {/* Retirement bar */}
                                            {item.retirement > 0 && (
                                                <div className="relative flex flex-col items-center">
                                                    <div
                                                        className="w-15 md:w-45 bg-[#939D3C] flex items-center justify-center text-white font-semibold text-sm"
                                                        style={{
                                                            height: `${(item.retirement / maxValue) * chartHeight}px`,
                                                        }}
                                                    >
                                                        {item.retirement} CR
                                                    </div>
                                                </div>
                                            )}

                                            {/* Retirement Plan bar */}
                                            {item.plan > 0 && (
                                                <div className="relative flex flex-col items-center">
                                                    <div
                                                        className="w-15 md:w-45 bg-[#264F58] flex items-center justify-center text-white font-semibold text-sm"
                                                        style={{
                                                            height: `${(item.plan / maxValue) * chartHeight}px`,
                                                        }}
                                                    >
                                                        {item.plan} CR
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* X-axis label */}
                                        <div className="ff_assistant text-xs text-black font-normal -mb-6">
                                            {item.year}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-8">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#8C9150]" />
                        <span className="text-sm text-gray-700">Retirement</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#233B43]" />
                        <span className="text-sm text-gray-700">Retirement Plan</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CorpusProjectionChart