/* eslint-disable react-hooks/refs */
import { useState, useRef } from "react"
import { DropdownArrow } from "../common/Icons"

const BlogFaqs = ({ pdfBanner = {}, faqSection = {} }) => {
    const [open, setOpen] = useState(null)
    const contentRefs = useRef([])

    const toggle = (i) => {
        setOpen(open === i ? null : i)
    }

    const renderAnswer = (text) => {
        return text.split(/\n\s*\n/)   // double line break = new paragraph
            .map((para, i) => (
                <p key={i} className="mb-3 last:mb-0 leading-relaxed">
                    {para.trim()}
                </p>
            ))
    }


    return (
        <div className="mt-8.5">
            {/* PDF Banner */}
            {pdfBanner?.title && (
                <div className="bg-linear-to-r from-[#8B6B47] to-[#A7865E] p-4 xl:p-8 rounded flex flex-col md:flex-row justify-between items-center gap-4 lg:gap-6">
                    <h3 className="text-white text-xl lg:text-2xl font-normal w-full">{pdfBanner.title}</h3>
                    <input
                        type="email"
                        placeholder="Enter mail id"
                        className="w-full px-4 py-3.25 rounded bg-white outline-none font-semibold leading-6 tracking-[0.2%] text-[#38393B] text-base lg:text-lg"
                    />
                </div>
            )}

            {/* FAQ Heading */}
            {faqSection?.heading && (
                <h2 className="text-lg lg:text-xl text-black font-normal mb-6 mt-12">
                    {faqSection.heading}
                </h2>
            )}

            {/* Accordion */}
            <div className="space-y-4">
                {faqSection?.faqs?.map((faq, i) => {
                    const isOpen = open === i

                    return (
                        <div key={i} className="bg-white  p-4 xl:p-8 rounded border border-[#E6E6E6] overflow-hidden">
                            <button
                                onClick={() => toggle(i)}
                                className="w-full text-left font-medium leading-7 flex justify-between items-center"
                            >
                                {faq.q}
                                <span className={`text-xl transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                                   <DropdownArrow/>
                                </span>
                            </button>

                            {/* Animated Content */}
                            <div
                                ref={el => contentRefs.current[i] = el}
                                style={{
                                    maxHeight: isOpen
                                        ? contentRefs.current[i]?.scrollHeight + "px"
                                        : "0px",
                                }}
                                className="overflow-hidden transition-all duration-300 ease-in-out"
                            >
                                <div className="ff_assistant text-black pt-2.5 lg:pt-6 leading-relaxed">
                                    {renderAnswer(faq.a)}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default BlogFaqs
