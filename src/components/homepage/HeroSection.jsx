import React, { useRef } from "react"
import { PushDownArrow } from "../common/Icons"
// 👆 apni image ka path yaha daalo (jo upload hui hai)

const HeroSection = ({ title, Image }) => {
    const heroRef = useRef(null)


    const scrollDown = () => {
        const nextSection = heroRef.current?.nextElementSibling
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: "smooth" })
        }
    }
    return (
        <section ref={heroRef} className="relative w-full h-screen flex  lg:items-center">

            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${Image.url})` }}
            />

            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Content */}
            <div className="relative z-10 2xl:max-w-444 mx-auto px-5 w-full">
                <div className="w-full lg:w-2/3 text-white mt-36 lg:mt-14">

                    <h1 className="text-[40px] lg:text-5xl xl:text-[56px] 2xl:text-[64px] leading-[140%] font-normal md:max-w-130 lg:max-w-200 2xl:max-w-247.5">
                        {title}

                    </h1>

                </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
                <div onClick={scrollDown} className="w-10 xl:w-16 h-10 xl:h-16 rounded-full bg-black/60 flex items-center justify-center backdrop-blur border border-[#A8A8A8] animate-bounce">
                    <PushDownArrow />
                </div>
            </div>
        </section>
    )
}

export default HeroSection
