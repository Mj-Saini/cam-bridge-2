import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine
} from "recharts"

const FDChart = ({ amount, rate, years }) => {
    const data = Array.from({ length: years + 1 }, (_, i) => {
        const invested = amount * i
        const maturity = amount * i * Math.pow(1 + rate / 100, i / years)
        return { year: i, invested, maturity }
    })

    return (
        <div className="w-full h-96 mt-10">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#9BE15D" stopOpacity={0.5} />
                            <stop offset="100%" stopColor="#9BE15D" stopOpacity={0} />
                        </linearGradient>

                        <linearGradient id="brownFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#B49B77" stopOpacity={0.5} />
                            <stop offset="100%" stopColor="#B49B77" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <XAxis dataKey="year" />
                    <YAxis hide />
                    <Tooltip />
                    <ReferenceLine x={Math.floor(years * 0.75)} stroke="#000" />

                    {/* 🟤 Total Invested Line */}
                    <Area
                        type="monotone"
                        dataKey="invested"
                        stroke="#A67C52"
                        fill="url(#brownFill)"
                        strokeWidth={2}
                    />

                    {/* 🟢 Maturity Value Line */}
                    <Area
                        type="monotone"
                        dataKey="maturity"
                        stroke="#6BBE44"
                        fill="url(#greenFill)"
                        strokeWidth={3}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export default FDChart
