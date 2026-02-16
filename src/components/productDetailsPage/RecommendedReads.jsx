const RecommendedReads = ({ reads }) => {
    return (
        <div>
            <div className="flex justify-between mb-3">
                <h3 className="text-xl xl:text-2xl text-black font-normal leading-7">Recommended Reads</h3>
                <button className="text-base xl:text-lg text-black font-normal leading-7">See all</button>
            </div>

            <div className="grid md:grid-cols-3 gap-4 xl:gap-8 mt-3 xl:mt-6">
                {reads.map((r, i) => (
                    <div
                        key={i}
                        className="text-white rounded-xs p-4 xl:p-8 flex flex-col justify-between h-75"
                        style={{ background: r.bg }}
                    >
                        <h4 className="text-2xl xl:text-[32px] font-bold leading-[110%]">{r.title}</h4>
                        <p className="ff_assistant text-lg xl:text-xl font-semibold">{r.date}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecommendedReads
