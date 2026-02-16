import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
} from "recharts"

const InvestmentAreaChart = ({ data }) => {
    return (
        <div className="w-full h-95 mt-8">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>

                    <defs>
                        {/* Maturity Green Gradient */}
                        <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#9BE15D" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#9BE15D" stopOpacity={0} />
                        </linearGradient>

                        {/* Invested Brown Gradient */}
                        <linearGradient id="brownGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#B49B77" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#B49B77" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid vertical={false} stroke="#ECECEC" />

                    <XAxis padding={{ left: 20 }} dataKey="year" tick={{ fill: "#6D6D6D" }} />
                    <YAxis  tick={{ fill: "#6D6D6D" }} hide={true} />

                    {/* Invested Line */}
                    <Area
                        type="monotone"
                        dataKey="invested"
                        stroke="#A4834C"
                        strokeWidth={3}
                        fill="url(#brownGradient)"
                        dot={{ r: 4 }}
                    />

                    {/* Maturity Line */}
                    <Area
                        type="monotone"
                        dataKey="maturity"
                        stroke="#6BCB2E"
                        strokeWidth={3}
                        fill="url(#greenGradient)"
                        dot={{ r: 4 }}
                    />

                    {/* Vertical guide line */}
                    <ReferenceLine x={6} stroke="#000" strokeDasharray="3 3" />

                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export default InvestmentAreaChart
