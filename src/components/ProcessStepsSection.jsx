

import { ChartIcon, HandIcon, UserIcon } from "./common/Icons"



const iconMap = {
    profile: UserIcon,
    chart: ChartIcon,
    handshake: HandIcon,
    user: UserIcon,
}

const ProcessStepsSection = ({ heading, description, steps }) => {
    return (
        <section className="bg-[#FAF7F2] py-8 md:py-12 xl:py-24">
            <div className="custom_container px-5 mx-auto max-w-5xl">

                {/* Header */}
                <h2 className="text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6 text-black">
                    {heading}
                </h2>
                <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                    {description}
                </p>

                {/* Timeline */}
                <div className="relative mt-6 xl:mt-12">

                    {/* Vertical line */}

                    {steps.map((step, i) => {
                        const Icon = iconMap[step.icon]
                        const isLast = i === steps.length - 1
                        return (
                            <div key={i} className="relative flex gap-4 xl:gap-7 mb-10 last:mb-0">

                                {/* Icon Circle */}
                                <div className=" flex items-center justify-center relative">
                                    {Icon && <Icon className="w-5 h-5" />}
                                    {!isLast && (
                                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-0.5 h-8.5 bg-black" />
                                    )}

                                </div>

                                {/* Content */}
                                <div className="">
                                    <h3 className="text-xl xl:text-2xl font-semibold text-black mb-1">
                                        {step.title}
                                    </h3>
                                    <p className="ff_assistant text-xl xl:text-2xl text-black leading-relaxed">
                                        {step.text}
                                    </p>
                                </div>

                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}

export default ProcessStepsSection
