const GaugeMeter = ({ value = 50, label = "Balanced", graphStyling, progressBar }) => {
    const center = 100
    const radius = 80

    const circumference = 2 * Math.PI * radius
    const arcLength = circumference * 0.75 // 270° arc
    const dashOffset = arcLength - (value / 75) * arcLength
    

    return (
        <div className="flex flex-col items-center justify-center w-full">

            <svg viewBox="0 0 200 200" className={`w-full max-w-50 ${graphStyling}`}>

                {/* ================= TRACK ================= */}
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#D1D5DB"
                    strokeWidth="14"
                    strokeDasharray={arcLength}
                    strokeDashoffset="0"
                    style={{
                        transform: "rotate(135deg)",
                        transformOrigin: "50% 50%",
                    }}
                />

                {/* ================= PROGRESS ================= */}
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={progressBar}
                    strokeWidth="16"   // slightly bigger
                    strokeDasharray={arcLength}
                    strokeDashoffset={dashOffset}
                    style={{
                        transform: "rotate(135deg)",
                        transformOrigin: "50% 50%",
                        transition: "stroke-dashoffset 0.6s ease",
                    }}
                />


                {/* ================= TICKS ================= */}
                {[...Array(51)].map((_, i) => {
                    const deg = 135 + (i * 270) / 50
                    const rad = (deg * Math.PI) / 180

                    const outer = 72   // INSIDE arc
                    const inner = i % 5 === 0 ? 60 : 66

                    const x1 = center + Math.cos(rad) * outer
                    const y1 = center + Math.sin(rad) * outer
                    const x2 = center + Math.cos(rad) * inner
                    const y2 = center + Math.sin(rad) * inner

                    return (
                        <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#333"
                            strokeWidth={i % 5 === 0 ? 2 : 1}
                        />
                    )
                })}

                {/* ================= NUMBERS ================= */}
                {[...Array(11)].map((_, i) => {
                    const deg = 135 + (i * 270) / 10
                    const rad = (deg * Math.PI) / 180

                    const r = 52
                    const x = center + Math.cos(rad) * r
                    const y = center + Math.sin(rad) * r

                    return (
                        <text
                            key={i}
                            x={x}
                            y={y}
                            fontSize="11"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="#222"
                        >
                            {i * 10}
                        </text>
                    )
                })}

                {/* ================= NEEDLE ================= */}
                <line
                    x1={center}
                    y1={center}
                    x2={center}
                    y2="42"
                    stroke={progressBar}
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{
                        transformOrigin: "100px 100px",
                        transform: `rotate(${135 + (value / 75) * 270}deg)`,
                        transition: "transform 0.6s ease",
                    }}
                />

                {/* ================= CENTER DOT ================= */}
                <circle
                    cx={center}
                    cy={center}
                    r="7"
                    fill="white"
                    stroke={progressBar}
                    strokeWidth="4"
                />
            </svg>

            <p className="-mt-4 text-lg font-semibold capitalize">{label}</p>
        </div>
    )
}

export default GaugeMeter
