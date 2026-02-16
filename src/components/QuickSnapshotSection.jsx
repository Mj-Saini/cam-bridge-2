// components/common/QuickSnapshotSection.jsx

const QuickSnapshotSection = ({ left, table }) => {
    return (
        <section className="bg-white py-16 xl:py-24">
            <div className="custom_container px-5 mx-auto grid xl:grid-cols-2 gap-12 items-center">

                {/* LEFT TEXT */}
                <div>
                    <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                        {left.heading}
                    </h2>

                    <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                        {left.text}
                    </p>
                </div>

                {/* TABLE CARD */}
                <div className="bg-white border border-[#1314154D] rounded overflow-hidden p-3 xl:p-6">

                    {/* HEADER ROW */}
                    <div className="grid grid-cols-3">
                        {table.headers.map((h, i) => (
                            <div
                                key={i}
                                className="p-1.5 sm:p-3 text-sm sm:text-base xl:text-lg font-semibold text-[#131415] lg:leading-10 border-b border-[#D0D0D0] "
                            >
                                {h}
                            </div>
                        ))}
                    </div>

                    {/* BODY ROWS */}
                    {table.rows.map((row, i) => {
                        const isLastRow = i === table.rows.length - 1;

                        return (
                            <div
                                key={i}
                                className={`grid grid-cols-3 ${!isLastRow ? "border-b border-[#E5E5E5]" : ""
                                    }`}
                            >
                                <div
                                    className={`p-1.5 sm:p-3 text-xs sm:text-sm font-semibold text-[#131415] lg:leading-10 ${!isLastRow ? "border-b border-[#D0D0D0]" : ""
                                        }`}
                                >
                                    {row.feature}
                                </div>

                                <div
                                    className={`p-1.5 sm:p-3 text-xs sm:text-sm font-normal text-[#131415] lg:leading-10 ${!isLastRow ? "border-b border-[#D0D0D0]" : ""
                                        }`}
                                >
                                    {row.diy}
                                </div>

                                <div
                                    className={`p-1.5 sm:p-3 text-xs sm:text-sm font-normal text-[#131415] lg:leading-10 ${!isLastRow ? "border-b border-[#D0D0D0]" : ""
                                        }`}
                                >
                                    {row.expert}
                                </div>
                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    )
}

export default QuickSnapshotSection
