import { PieChart, Pie, Cell, Tooltip } from "recharts"

const DonutChartCard = ({ title, data }) => {
    return (
        <div className="bg-white h-full border border-[#A8A8A8] rounded p-2 xl:p-4">
            <h3 className="ff_assistant text-lg xl:text-xl font-normal">{title}</h3>

            <div className="flex items-center">
                <PieChart width={206} height={206}>
                    <Pie
                        data={data.chart}
                        innerRadius={50}
                        outerRadius={70}
                        dataKey="value"
                    >
                        {data.chart.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>

                <div className="space-y-1 text-sm">
                    {data.legend.map((l, i) => (
                        <div key={i} className="flex justify-between gap-8">
                            <div className="flex gap-2 items-center">
                                <span style={{ backgroundColor: l.color }} className={`inline-block rounded-full w-3 h-1`}></span>
                                <span className="ff_assistant font-normal text-sm text-black">{l.label}</span>
                           </div>
                            <span className="font-normal text-sm text-black">{l.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DonutChartCard
