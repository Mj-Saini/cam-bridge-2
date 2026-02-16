

const MilestonesSection = ({ heading, items }) => {
    return (
        <section className="bg-[#FAF7F2] py-16 xl:py-24">
            <div className="custom_container px-5 mx-auto">

                <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                    {heading}
                </h2>

                <div className="space-y-6 mt-3 md:mt-8 xl:mt-18">
                    {items.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white p-4 xl:p-8 flex gap-2.5 md:gap-5 xl:gap-8 items-center"
                        >
                            {/* LEFT IMAGE */}
                            <div className="w-25 xl:w-50 h-20 xl:h-45">
                                <img src={item.image} alt={item.title} className="w-full h-full" />
                              
                            </div>

                            {/* CONTENT */}
                            <div className="flex-1">
                                <div className="flex justify-end mb-1">
                                    <span className="text-[10px] xl:text-xs bg-[#097EEB] text-white px-1 py-0.6 rounded-xs">
                                    {item.date}
                                    </span>
                                </div>
                                
                                    <h3 className="ff_assistant font-normal  text-xl xl:text-2xl leading-[140%] text-black">
                                        {item.title}
                                    </h3>

                                   
                                

                                <p className="ff_assistant leading-[140%] text-sm xl:text-base text-[#23282D] mt-3 ">
                                    {item.desc}
                                </p>
                                <p className="text-xs font-normal text-[#6D7173] mt-3.5 leading-4 xl:mt-7">{item.views}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MilestonesSection
