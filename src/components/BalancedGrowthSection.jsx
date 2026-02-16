import { GrowthIcon2, HighPerformNoteIcon } from "./common/Icons"


const iconMap = {
    growth: HighPerformNoteIcon,
}

const BalancedGrowthSection = ({ heading, description, cards }) => {
    return (
        <section className="bg-white py-14 xl:py-20">
            <div className="custom_container px-5 mx-auto">

                {/* Header */}
                <div className="mb-6 xl:mb-10">
                    <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                        {heading}
                    </h2>
                    <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                        {description}
                    </p>
                </div>

                {/* Cards */}
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-8">
                    {cards.map((card, i) => {
                        const IconComponent = iconMap[card.icon]
                        return (
                            <div
                                key={i}
                                className="gradient_border p-6 xl:p-8 rounded-sm hover:shadow-md transition"
                            >
                                {IconComponent && (
                                    <div className="mb-5 xl:mb-10">
                                        <IconComponent className="w-10 lg:w-16 h-10 lg:h-16" />
                                    </div>
                                )}

                                <h3 className="text-xl xl:text-2xl text-black font-semibold mb-3 ">
                                    {card.title}
                                </h3>

                                <p className="ff_assistant text-xl xl:text-2xl text-black leading-relaxed">
                                    {card.desc}
                                </p>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}

export default BalancedGrowthSection
