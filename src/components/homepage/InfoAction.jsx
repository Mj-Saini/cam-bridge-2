


import Slider from "react-slick"
import CommonBtn from "../common/CommonBtn"
import { NextArrowIcon, RightArrowIcon } from "../common/Icons"
import { useRef } from "react"

const InfoAction = ({
    heading,
    subheading,
    buttonText,
    buttonLink,
    bottombuttonText,
    bottombuttonLink,
    cards,
    showButton,
    layout = "bottom",
}) => {
    const isFull = layout === "full"
    const sliderRef=useRef()

    const sliderSettings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024, 
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: true,
                }
            },
            {
                breakpoint: 768, 
                settings: {
                    slidesToShow: 1, 
                    slidesToScroll: 1,
                }
            },
           ]
    }

    const CardUI = (card, i) => (
        <div
            key={i}
            className={`relative group overflow-hidden bg-black ${card.imgParentStyling || ""}`}
        >
            {card.image && (
                <img
                    src={card.image.url}
                    alt={card.image.alt}
                    className="w-full h-110 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            )}

            <div
                className={`absolute inset-0 text-white flex w-full ${isFull ? "items-center justify-center text-center" : "items-end"
                    }`}
            >
                <div
                    className={`w-full p-4 xl:p-6 ${isFull
                            ? "bg-black/60 backdrop-blur-sm h-full flex flex-col justify-center items-center"
                            : card.overlayStyling || ""
                        }`}
                >
                    <h3
                        className={`${card.headingStyling || ""} text-lg xl:text-xl 2xl:text-[32px] font-bold mb-2 relative ${card.topLine && !isFull
                                ? "pt-4 before:content-[''] before:absolute before:top-0 before:left-0 before:w-3/4 before:h-0.5 before:bg-[#E2BB5F]"
                                : ""
                            }`}
                    >
                        {card.title}
                    </h3>

                    <p className="ff_assistant text-base xl:text-xl font-normal max-w-md">
                        {card.description}
                    </p>
                </div>
            </div>
        </div>
    )

    return (
        <section className="w-full bg-white py-8 md:py-12 lg:pb-20 xl:py-21">
            <div className="custom_container px-5 mx-auto">

                {/* HEADER */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6 mb-2.5 md:mb-8.5">
                    <div className="flex flex-col gap-2 xl:gap-6">
                        <h2 className="text-xl md:text-3xl lg:text-[40px] font-semibold text_gradient">
                            {heading}
                        </h2>
                        <p className="ff_assistant font-light tracking-wider text-sm md:text-xl lg:text-[28px] text-black leading-[140%]">
                            {subheading}
                        </p>
                    </div>

                    {showButton && !isFull && (
                        <div className="flex justify-end">
                            <CommonBtn
                                label={buttonText}
                                to={buttonLink}
                                icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                                variant="transparent"
                                className="py-2 lg:py-3 px-4 whitespace-nowrap"
                            />
                        </div>
                    )}
                </div>

                {/* ===== MOBILE SLIDER ===== */}
                <div className="md:hidden">
                    <Slider ref={sliderRef} {...sliderSettings}>
                        {cards?.map((card, i) => (
                            <div key={i} className="px-2">
                                {CardUI(card, i)}
                            </div>
                        ))}
                    </Slider>
                    <div className="flex items-center justify-center gap-28 mt-4.5">

                        <span onClick={() => sliderRef.current.slickPrev()} className="inline-flex items-center justify-center w-8 h-8  rounded-full! -scale-100 z-50 relative gradient_border">
                            <NextArrowIcon className='text-[#85613F]'/>
                        </span>
                        <span onClick={() => sliderRef.current.slickNext()} className="inline-flex items-center justify-center w-8 h-8 rounded-full! z-50 relative gradient_border">
                            <NextArrowIcon className='text-[#85613F]' />
                        </span>
                    </div>
                </div>

                {/* ===== DESKTOP GRID ===== */}
                <div
                    className={`hidden md:grid gap-8 ${isFull ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"
                        }`}
                >
                    {cards?.map((card, i) => CardUI(card, i))}
                </div>

                {/* BUTTON BELOW GRID */}
                {isFull && buttonText && (
                    <div className="flex justify-start mt-10">
                        <CommonBtn
                            label={bottombuttonText}
                            to={bottombuttonLink}
                            icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                            variant="transparent"
                            className="py-2 lg:py-3 px-4 whitespace-nowrap"
                        />
                    </div>
                )}
            </div>
        </section>
    )
}

export default InfoAction
