import React from "react"
import Separator from "../common/Separator"
import { QuoteIcon } from "../common/Icons"
import { renderRichText } from "../../utils/RenderText"

const SingleTestimonial = ({ heading, Image }) => {
    return (
        <section className="w-full bg-[#FBF7F4] py-8 sm:py-12 xl:py-20">
            <div className="custom_container px-5 mx-auto">

                {/* Top Content */}
                <div className="flex flex-wrap items-center pb-3 lg:pb-6 lg:py-10 2xl:py-26">

                    {/* LEFT SIDE — TEXT */}
                    <div className="w-full lg:w-1/2 order-2 lg:order-1 lg:pe-5  mt-3 lg:mt-0">

                        {/* Quote Icon */}
                        <QuoteIcon />

                        {/* Quote Text */}
                        <p className="ff_assistant font-light text-sm md:text-2xl lg:text-4xl xl:text-[42px] text-black leading-[130%] xl:leading-17.5 ">
                            {renderRichText(heading)}
                        </p>

                        {/* Underline */}
                        <Separator className="border-t lg:border-t-4 border-[#E2BB5F] my-4 lg:my-6 max-w-28 lg:max-w-65.75" />

                        {/* Name */}
                        <p className="font-semibold text-lg md:text-3xl lg:text-4xl leading-7 text-black">
                            Atul Kulkarni
                        </p>
                    </div>

                    {/* RIGHT SIDE — VIDEO */}
                    <div className="w-full lg:w-1/2 order-1 lg:order-2 lg:ps-5">
                        <img className="w-full" src={Image.url} alt={Image.alt} />
                    </div>
                </div>
                <Separator className="border-t-2 border-[#E2BB5F] pb-3" />
                {/* Bottom Disclaimer */}
                <div className=" text-[10px] text-[#B3B3B3] font-semibold leading-[100%] pt-3">
                    Note: Mr. Atul Kulkarni is a client of Cambridge Wealth and has shared his testimonial on a purely personal and voluntary basis. He has no other relationship with Baker Street Fintech Pvt. Ltd and this message should not be taken as any endorsement or promotion. Mutual funds are subject to market risks. Please read all scheme related documents carefully before investing.
                </div>

            </div>
        </section>
    )
}

export default SingleTestimonial
