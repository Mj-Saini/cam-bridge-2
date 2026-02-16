import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts"

const InvestmentBarChart = ({ data, xPadding = { left: 0, right: 0 }, }) => {
 

    return (
        <div className="w-full h-75">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    barCategoryGap="30%"
                    margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                >
                    {/* ===== GRADIENT DEFINITIONS ===== */}
                    <defs>
                        {/* Base bar gradient (same as before) */}
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#85613F" />
                            <stop offset="100%" stopColor="#C29B72" />
                        </linearGradient>

                        {/* 🔥 NEW Gain Gradient */}
                        <linearGradient id="gainGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="-0.08%" stopColor="#85613F" />
                            <stop offset="-0.07%" stopColor="#996126" />
                            <stop offset="99.92%" stopColor="#614327" />
                        </linearGradient>
                    </defs>

                    {/* ===== GRID ===== */}
                    <CartesianGrid vertical={false} stroke="#E5E5E5" />

                    {/* ===== X AXIS ===== */}
                    <XAxis
                        dataKey="label"
                        tick={{ fill: "#6D6D6D", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        padding={xPadding} 
                    />

                    {/* ===== Y AXIS ===== */}
                    <YAxis
                        tick={{ fill: "#6D6D6D", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        domain={[0, 5]}
                        ticks={[0, 1, 2, 3, 4, 5]}
                        tickFormatter={(v) => `${v}L`}
                    />

                    {/* ===== BARS ===== */}
                    <Bar
                        dataKey="base"
                        stackId="a"
                        fill="url(#barGradient)"
                        barSize={100}
                        
                    />

                    <Bar
                        dataKey="gain"
                        stackId="a"
                        fill="url(#gainGradient)"
                        barSize={100}
                       
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default InvestmentBarChart
