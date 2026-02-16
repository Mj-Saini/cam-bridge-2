
import { renderRichText } from "../../utils/RenderText"
import CommonBtn from "../common/CommonBtn"
import { RightArrowIcon } from "../common/Icons"

const ImgCarousel = ({ heading, description, Image, buttonText, buttonLink, layout, showButton }) => {

    const isImageRight = layout?.toLowerCase() === "imageright"

    return (
        <section className="w-full bg-white py-8 md:py-14 xl:py-20">
            <div className="custom_container px-5 mx-auto">

                {/* Layout Wrapper */}
                <div className="flex flex-wrap items-center justify-center ">

                    {/* Left */}
                    <div
                        className={`w-full sm:w-3/4 lg:w-1/2 mt-3 lg:mt-0 ${isImageRight
                            ? "order-2 lg:order-2 lg:ps-6 xl:ps-11"
                            : "order-2 lg:order-1 lg:pe-6 xl:pe-11"
                            }`}

                    >
                        <img
                            src={Image.url}
                            alt={Image.alt}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Right */}
                    <div className={`w-full lg:w-1/2  ${isImageRight
                        ? "order-1 lg:order-1 lg:pe-6 xl:pe-11"
                        : "order-1 lg:order-2 lg:ps-6 xl:ps-11"
                        }`}>

                        <h2 className="text-2xl md:text-3xl xl:text-[40px] font-semibold text_gradient mb-3 lg:mb-6">
                            {heading}
                        </h2>
                        {description.map((para, index) => (
                            <p
                                key={index}
                                className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] text-black leading-[140%] pb-3"
                            >
                                {renderRichText(para)}
                            </p>
                        ))}
                        {showButton && <CommonBtn
                            label={buttonText}
                            to={buttonLink}
                            icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                            variant="transparent"
                            className="rounded-0 py-2 lg:py-3 text-lg lg:text-xl leading-[100%] font-semibold mt-3 xl:mt-10 hidden! lg:inline-flex!" />
                        }
                        
                    </div>
                    

                </div>
                {showButton && <CommonBtn
                    label={buttonText}
                    to={buttonLink}
                    icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                    variant="transparent"
                    className="rounded-0 py-2 lg:py-3 text-lg lg:text-xl leading-[100%] font-semibold mt-5 xl:mt-10  lg:hidden! flex!" />
                }
            </div>
        </section>

    )
}


export default ImgCarousel
