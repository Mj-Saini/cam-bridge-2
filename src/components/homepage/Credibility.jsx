import bgImg from '../../assets/images/png/bg-pattren.jpg'

const Credibility = ({ heading, description, stats }) => {
    return (
        <section className="w-full bg-black text-white py-8 md:py-12 lg:py-20 relative overflow-hidden">

            {/* Pattern */}
            <div
                style={{ backgroundImage: `url(${bgImg})` }}
                className="absolute inset-0 opacity-85  bg-cover bg-center" />

            <div className="relative z-10 custom_container px-5 lg:py-11 mx-auto">

                <div className="flex flex-wrap justify-between lg:items-center ">

                    {/* LEFT */}
                    <div className="w-full lg:w-6/12 ">
                        <h2 className="text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 md:mb-6 lg:mb-10">
                            {heading}
                        </h2>

                        <p className="ff_assistant font-light tracking-wider text-sm md:text-xl xl:text-[28px] leading-[140%] text-white">
                            {description}
                        </p>
                    </div>

                    {/* RIGHT STATS */}
                    <div className="w-full lg:w-6/12 lg:ps-10 mt-6 lg:mt-0 flex flex-wrap justify-between">

                        {stats?.map((item, i) => (
                            <div
                                key={i}
                                className={`  flex flex-col md:px-4 py-6 relative ${i % 2 !== 0 ? "items-end text-right w-7/12 md:w-1/2" : "items-start text-left w-5/12 md:w-1/2"}  md:items-start md:text-left
      `}
                            >
                                {/* Vertical divider (except first column) */}
                                {i % 2 !== 0 && (
                                    <div className="absolute left-0 top-6 bottom-6 w-px bg-[#E2BB5F] hidden md:block" />
                                )}

                                {/* Horizontal divider (bottom row) */}
                                {i < 2 && (
                                    <div className="absolute left-6 right-6 bottom-0 h-px bg-[#E2BB5F] hidden md:block" />
                                )}

                                <h3 className={`text-2xl md:text-4xl xl:text-[56px] 2xl:text-[64px] leading-[140%] font-semibold whitespace-nowrap text_gradient2 `}>
                                    {item.value}
                                </h3>

                                <p className="ff_assistant text-lg xl:text-2xl text-white">
                                    {item.label}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>
            </div>
        </section>
    )
}

export default Credibility
