
import { GrowthIcon2 } from "./common/Icons"

const iconMap = {
    growth: GrowthIcon2,
}

const AltInvestGridSection = ({ left, cards }) => {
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

                {/* RIGHT GRID */}
                <div className="grid grid-cols-2 gap-0.5">

                    {cards.map((card, i) => {
                        const isFull = card.span === "full"

                        return (
                            <div
                                key={i}
                                className={`relative bg-[#111112]  text-white p-3 sm:p-6 xl:p-8  border border-white/10
                                    ${isFull ? "col-span-2 flex justify-between items-center" : ""}
                                    `}
                            >
                                <span className={` w-16 xl:w-32.5 h-16 xl:h-32.5 mb-3 xl:mb-6 ${i == 0 ? "hidden" :"inline-block"}`}>

                                </span>
                                <div className="">
                                    <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-normal mb-3 tracking-[-1px]">
                                        {card.title}
                                    </h3>
                                    <p className=" ff_assistant text-sm sm:text-base xl:text-lg text-[#B4B4B4] md:leading-7 tracking-[0.54px]">
                                        {card.desc}
                                    </p>
                                </div>

                                {card.icon && (() => {
                                    const Icon = iconMap[card.icon]
                                    return <Icon  />
                                })()}


                            </div>
                        )
                    })}

                </div>
            </div>
        </section>
    )
}

export default AltInvestGridSection
