

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts"

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white border border-gray-200 rounded-md shadow px-3 py-2 text-xs">
                <span className="text-blue-600 font-medium">
                    Category Avg: {payload[0].value} Cr
                </span>
            </div>
        )
    }
    return null
}

const ChartSection = ({ data = [] }) => {
    return (
        <div >

            {/* Heading */}
            <h2 className="text-xl xl:text-2xl font-normal mb-4 xl:mb-8">
                Retirement corpus
            </h2>

            {/* Chart */}
            <div className="w-full h-65 md:h-85">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{
                            top: 20,
                            right: 10,
                            left: 0,   // 🔥 removes left mobile gap
                            bottom: 10,
                        }}
                    >
                        <CartesianGrid stroke="#E5E5E5" vertical={false} />

                        {/* X Axis */}
                        <XAxis
                            dataKey="year"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#666", fontSize: 12 }}
                            padding={{ right: 40, left:40 }} // small right breathing space
                        />

                        {/* Y Axis */}
                        <YAxis
                            width={35}   // 🔥 very important fix
                            axisLine={false}
                            tickLine={false}
                            domain={[0, 5]}
                            ticks={[0, 1, 2, 3, 4, 5]}
                            tickFormatter={(v) => (v === 0 ? "0" : `${v} Cr`)}
                            tick={{ fill: "#666", fontSize: 12 }}
                        />

                        <Tooltip content={<CustomTooltip />} />

                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#2563EB"
                            strokeWidth={2.5}
                            dot={{
                                r: 5,
                                stroke: "#2563EB",
                                strokeWidth: 2,
                                fill: "white",
                            }}
                            activeDot={{ r: 7 }}
                            isAnimationActive={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-2 mt-3 text-sm text-gray-600">
                <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                Retirement
            </div>
        </div>
    )
}

export default ChartSection
