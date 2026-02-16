import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts"

const FundHistoryChart = ({ data, legend }) => {
    return (
        <div className="h-85 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid stroke="#D9D9D9" vertical={false} />
                    <XAxis
                        dataKey="name"
                        padding={{ left: 100, right: 100 }}
                    />
                    <YAxis
                        tickFormatter={(v) => `${v / 1000}k`}
                        axisLine={false}      // ❌ left vertical line remove
                        tickLine={false}
                    />
                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="fund"
                        stroke={legend[0].color}
                        strokeWidth={3}
                        dot={{ r: 4 }}
                    />

                    <Line
                        type="monotone"
                        dataKey="category"
                        stroke={legend[1].color}
                        strokeWidth={3}
                        dot={{ r: 4 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export default FundHistoryChart
