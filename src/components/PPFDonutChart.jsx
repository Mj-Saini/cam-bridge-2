import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const data = [
    { name: "Principal Amount", value: 60, color: "#6E5874" },
    { name: "Pension Wealth", value: 40, color: "#D9C2DD" }
]

const PPFDonutChart = () => {
    return (
        <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-10">

            {/* Donut */}
            <div className="w-72 h-72">
                <ResponsiveContainer>
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={85}
                            outerRadius={120}
                            paddingAngle={1}
                            dataKey="value"
                        >
                            {data.map((entry, i) => (
                                <Cell key={i} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-6">
                {data.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: item.color }}
                        />
                        <p className="text-base font-medium text-black">{item.name}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default PPFDonutChart
