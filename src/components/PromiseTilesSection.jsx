import { MagnifireIcon, PortfolioIcon } from "./common/Icons"


const iconMap = {
    portfolio: PortfolioIcon,
    research: MagnifireIcon,
    flexible: MagnifireIcon,
    counsellor: MagnifireIcon,
}

const PromiseTilesSection = ({ left, tiles }) => {
    return (
        <section className="bg-white py-16 xl:py-24">
            <div className="custom_container px-5 mx-auto grid xl:grid-cols-[45%_55%] gap-4 xl:gap-8 items-center">

                {/* LEFT TEXT */}
                <div>
                    <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-12">
                        {left.heading}
                    </h2>
                    <p className="ff_assistant font-light text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                        {left.text}
                    </p>
                </div>

                {/* RIGHT TILES */}
                <div className="space-y-4">
                    {tiles.map((tile, i) => {
                        const Icon = iconMap[tile.icon]
                        return (
                            <div
                                key={i}
                                className="gradient_border px-3 py-3 xl:px-6 xl:py-6 flex items-center gap-3"
                            >
                                {Icon && <Icon className="w-5 h-5 text-[#8B6B47]" />}
                                <p className="text-xl xl:text-2xl text-black font-semibold leading-[120%]">
                                    {tile.text}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default PromiseTilesSection
