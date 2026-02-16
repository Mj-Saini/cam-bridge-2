
import { Link } from "react-router-dom"
import { GoArrowIcon, RightArrowIcon } from "./common/Icons"

const GrowthEquitySection = ({ heading, description, items }) => {
    return (
        <section className="bg-[#FAF7F2] py-14 xl:py-20">
            <div className="custom_container px-5 mx-auto">

                {/* Header */}
                <div className="mb-6 xl:mb-12">
                    <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                        {heading}
                    </h2>
                    <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                        {description}
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
                    {items.map((item, i) => (
                        <Link
                            key={i}
                            to={item.link}
                            className="group relative bg-white p-5 xl:p-6 border border-[#E5E5E5] hover:shadow-md transition"
                        >
                            {/* Left Accent Border */}
                            <span
                                className="absolute left-0 top-0 h-full w-1"
                                style={{ background: item.accentColor }}
                            />

                           

                            {/* Content */}
                            <h3 className="text-xl xl:text-2xl font-normal text-black mb-2 flex items-center justify-between">
                                {item.title}
                                {/* Arrow */}
                                <GoArrowIcon className="absolute right-4 top-4 text-black group-hover:translate-x-1 transition" />
                            </h3>
                            <p className="ff_assistant text-xl xl:text-2xl text-[#333333] leading-relaxed">
                                {item.desc}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default GrowthEquitySection
