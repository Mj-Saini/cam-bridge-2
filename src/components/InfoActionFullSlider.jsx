import Slider from "react-slick"
import CommonBtn from "./common/CommonBtn"
import { NextArrowIcon, RightArrowIcon } from "./common/Icons"
import { useRef } from "react"

const InfoActionFullSlider = ({
    heading,
    subheading,
    bottombuttonText,
    bottombuttonLink,
    cards,
}) => {
    const sliderRef = useRef()

    const sliderSettings = {
        dots: true,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
    }

    const CardUI = (card, i) => (
        <div key={i} className="relative group overflow-hidden bg-black">
            <img src={card.image.url} alt={card.image.alt} className="w-full h-95 object-cover" />

            <div className="absolute inset-0 text-white flex items-center justify-center text-center">
                <div className="bg-black/60  h-full flex flex-col justify-center items-center p-6">
                    <h3 className="text-lg xl:text-2xl font-bold mb-1.5">{card.title}</h3>
                    <p className="ff_assistant text-base xl:text-2xl max-w-md">{card.description}</p>
                </div>
            </div>
        </div>
    )

    return (
        <section className="w-full bg-white py-8 md:py-12 lg:pb-20 xl:py-21">
            <div className="custom_container px-5 mx-auto">

                <div className="mb-8">
                    <h2 className="text-xl md:text-3xl lg:text-[40px] font-semibold text_gradient">{heading}</h2>
                    <p className="ff_assistant text-sm md:text-xl lg:text-[28px]">{subheading}</p>
                </div>

                {/* Mobile */}
                <div className="md:hidden">
                    <Slider ref={sliderRef} {...sliderSettings}>
                        {cards.map((card, i) => <div key={i}>{CardUI(card, i)}</div>)}
                    </Slider>

                    <div className="flex justify-center gap-24 mt-4">
                        <span onClick={() => sliderRef.current.slickPrev()} className="w-8 h-8 flex items-center justify-center gradient_border rounded-full -scale-100">
                            <NextArrowIcon className="text-[#85613F]" />
                        </span>
                        <span onClick={() => sliderRef.current.slickNext()} className="w-8 h-8 flex items-center justify-center gradient_border rounded-full">
                            <NextArrowIcon className="text-[#85613F]" />
                        </span>
                    </div>
                </div>

                {/* Desktop */}
                <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {cards.map((card, i) => CardUI(card, i))}
                </div>

                <div className="mt-10">
                    <CommonBtn
                        label={bottombuttonText}
                        to={bottombuttonLink}
                        icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                        variant="transparent"
                        className="py-2 lg:py-3 px-4"
                    />
                </div>

            </div>
        </section>
    )
}

export default InfoActionFullSlider
