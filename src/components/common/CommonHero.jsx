

const CommonHero = ({ title, subtitle, categories = [], backgroundImage }) => {
    return (
        <section
            className="relative w-full min-h-115 flex items-end md:items-center justify-center md:text-center text-white pt-20 md:pt-30 md:pb-10"
            style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60" />

            <div className="relative z-10 custom_container px-5 pb-6 md:pb-14 pt-14">

                {/* Category Pills */}
                <div className="flex flex-wrap md:justify-center gap-2 sm:gap-3 mb-2 md:mb-6">
                    {categories.map((cat, i) => (
                        <span
                            key={i}
                            className="p-1.5 sm:p-2.5 rounded-full bg-white/30 text-black font-normal  text-[13px] sm:text-base xl:text-lg"
                        >
                            {cat}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h1 className="text-[32px] xl:text-[40px] font-semibold mb-2 md:mb-6 lg:mb-10 max-w-4xl mx-auto">
                    {title}
                </h1>

                {/* Subtitle */}
                <p className="ff_assistant font-light tracking-wider text-xl xl:text-[28px] leading-[140%] text-white max-w-7xl mx-auto">
                    {subtitle}
                </p>
            </div>
        </section>
    )
}

export default CommonHero
