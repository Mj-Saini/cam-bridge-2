import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
    { name: "Financial", value: 30.46, color: "#7B5F7B" },
    { name: "Technology", value: 18.09, color: "#9CA865" },
    { name: "Services", value: 8.88, color: "#5C8B94" },
    { name: "Chemicals", value: 8.55, color: "#2D3B3F" },
    { name: "Construction", value: 8.17, color: "#D4A574" },
    { name: "<XYZ>", value: 8.17, color: "#B8A084" },
    { name: "<XYZ>", value: 8.17, color: "#9B8B9B" },
    { name: "Other", value: 6.74, color: "#B5BA8F" },
];

const FundAllocationChart = () => {
    const renderCustomLabel = ({
        cx, cy, midAngle, outerRadius, percent, 
    }) => {
        const RADIAN = Math.PI / 180;

        // Smaller label placement distance
        const radius = outerRadius + 20;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        // Line coordinates
        const lineRadius = outerRadius + 3;
        const lineX = cx + lineRadius * Math.cos(-midAngle * RADIAN);
        const lineY = cy + lineRadius * Math.sin(-midAngle * RADIAN);

        return (
            <>
                {/* Line from pie to label */}
                <line
                    x1={lineX}
                    y1={lineY}
                    x2={x}
                    y2={y}
                    stroke="#000"
                    strokeWidth="1.5"
                />
                {/* Dot at the end */}
                <circle cx={x} cy={y} r="3" fill="#000" />
                {/* Percentage text */}
                <text
                    x={x > cx ? x + 10 : x - 10}
                    y={y}
                    fill="#000"
                    textAnchor={x > cx ? 'start' : 'end'}
                    dominantBaseline="central"
                    fontSize="14"
                    fontWeight="600"
                >
                    {`${Math.round(percent * 100)}%`}
                </text>
            </>
        );
    };

    return (
        <div className="bg-white rounded-lg border border-[#A8A8A8] p-5 xl:p-7 w-full">
            <h2 className="text-xl xl:text-2xl font-semibold mb-6">Fund Allocation</h2>

            <div className="flex flex-col lg:flex-row items-start gap-4 lg:h-62.5">
                {/* Pie Chart */}
                <div className="w-full lg:w-7/12 flex justify-center">
                    <div style={{ width: '300px', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="80%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={renderCustomLabel}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Legend */}
                <div className="w-full lg:w-5/12 flex items-center">
                    <div className="flex flex-col gap-2 w-full">
                        {data.map((entry, index) => (
                            <div key={index} className="flex justify-between items-center gap-8">
                                <div className="flex items-center gap-1.5">
                                    <span
                                        className="inline-block w-2.5 h-2.5 rounded-xs"
                                        style={{ backgroundColor: entry.color }}
                                    />
                                    <span className="text-base text-gray-800">{entry.name}</span>
                                </div>
                                <span className="font-normal text-sm text-black">
                                    {entry.value}%
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FundAllocationChart;