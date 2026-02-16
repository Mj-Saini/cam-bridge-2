import React from 'react'
import CommonBtn from '../common/CommonBtn'
import { AnalysisIcon, PerformanceIcon, RightArrowIcon, RiskIcon } from '../common/Icons'
const IconLinear = ({ heading, subheading, buttonText, buttonLink, features }) => {
    const iconMap = {
        analysis: <AnalysisIcon />,
        risk: <RiskIcon />,
        performance: <PerformanceIcon />,
    }

    return (
        <section className="w-full bg-[#FBF8F3] py-8 md:py-12 xl:py-24">
            <div className="custom_container px-5 mx-auto text-center">

                <h2 className="text-xl md:text-3xl lg:text-[40px] font-semibold text_gradient mb-3 xl:mb-6">
                    {heading}
                </h2>

                <p className="max-w-6xl mx-auto ff_assistant font-normal tracking-wider text-base md:text-xl lg:text-[28px] text-black leading-[140%] mb-6 xl:mb-12">
                    {subheading}
                </p>

                <CommonBtn
                    label={buttonText}
                    to={buttonLink}
                    variant="transparent"
                    icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                    className="px-6 py-3 mb-6 lg:mb-12 hidden! md:inline-flex!"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-12">
                    {features?.map((item, i) => (
                        <div key={i} className="space-y-1.5 xl:space-y-6">
                            <div className="flex justify-center">
                                {iconMap[item.icon]}
                            </div>

                            <h3 className="text-base lg:text-2xl font-medium md:font-semibold">{item.title}</h3>
                            <p className="ff_assistant font-light text-sm md:text-lg xl:text-2xl">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <CommonBtn
                    label={buttonText}
                    to={buttonLink}
                    variant="transparent"
                    icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                    className="px-6 py-3 mt-6  md:hidden! inline-flex!"
                />

            </div>
        </section>
    )
}


export default IconLinear
