const SecurityClosingSection = ({ heading, description, points }) => {
    return (
        <section className="relative py-16 xl:py-24 bg-[#FBF8F3] overflow-hidden">

            {/* GRID BACKGROUND EFFECT */}
            <div className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                    backgroundImage: `
            linear-gradient(to right, #E9E2D8 1px, transparent 1px),
            linear-gradient(to bottom, #E9E2D8 1px, transparent 1px)
          `,
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="relative custom_container px-5 mx-auto text-center max-w-4xl">

                {/* Heading */}
                <h2 className="text-2xl md:text-3xl xl:text-[40px] font-semibold text-black mb-4 xl:mb-6">
                    {heading}
                </h2>

                {/* Description */}
                <p className="ff_assistant text-lg md:text-2xl xl:text-[28px] text-black leading-[140%] mb-10 xl:mb-14">
                    {description}
                </p>

                {/* Bottom Points */}
                <div className="flex flex-col md:flex-row justify-center gap-6 xl:gap-16 text-sm xl:text-base font-medium text-black">
                    {points.map((item, i) => (
                        <p key={i} className="font-semibold text-xl xl:text-2xl py-4">
                            <span >{item.title}</span> – {item.text}
                        </p>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default SecurityClosingSection
