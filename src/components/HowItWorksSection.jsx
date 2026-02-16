import { useState } from "react"
import { DropdownArrow } from "./common/Icons"

const HowItWorksSection = ({ heading, intro, steps }) => {
    const [open, setOpen] = useState(0)

    return (
        <section className="bg-[#0D0D0D] py-8 md:py-12 xl:py-20 text-white">
            <div className="custom_container px-5 mx-auto">

                {/* Heading */}
                <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                    {heading}
                </h2>

                <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-white">
                    {intro}
                </p>

                {/* Grid */}
                <div className="grid xl:grid-cols-2 items-center mt-6 xl:mt-12">

                    {/* LEFT VIDEO / IMAGE PLACEHOLDER */}
                    <div className="bg-white min-h-75 xl:min-h-95" />

                    {/* RIGHT ACCORDION */}
                    <div className="border border-white/10 rounded-md overflow-hidden">

                        {steps.map((step, i) => {
                            const isOpen = open === i

                            return (
                                <div key={i} className="border-b border-white last:border-0 px-5 xl:px-12 py-4 xl:py-8">

                                    <button
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        className="w-full flex justify-between items-center text-left"
                                    >
                                        <span className="text-xl xl:text-2xl font-normal leading-[120%] xl:leading-10">
                                            {step.title}
                                        </span>

                                        <span>  <span
                                            className={`transition-transform w-10 h-10 inline-flex justify-center items-center rounded-full ${isOpen ? "scale-105 bg-white text-black" : ""}`}
                                        >
                                            <DropdownArrow />
                                        </span></span>
                                    </button>

                                    <div
                                        className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"}  `}
                                    >
                                        <div className="text-base xl:text-lg font-semibold text-[#B4B4B4] leading-7">
                                            {step.desc}
                                            <span className="h-1 bg-[#515151] mb-3 block mt-4 xl:mt-9">
                                                <span className="block w-3/4 bg-white h-full"></span>
                                            </span>
                                        </div>
                                    </div>

                                </div>
                            )
                        })}

                    </div>
                </div>
            </div>
        </section>
    )
}

export default HowItWorksSection
