/* eslint-disable react-hooks/refs */
import { useState, useRef } from "react"
import { DropdownArrow } from "../common/Icons"

const Faqs = ({ faqSection = [] }) => {
    const [open, setOpen] = useState(null)
    const contentRefs = useRef([])

    const toggle = (i) => {
        setOpen(open === i ? null : i)
    }

    const renderAnswer = (text = "") => {
        return text.split(/\n\s*\n/).map((para, i) => (
            <p key={i} className="mb-3 last:mb-0 leading-relaxed">
                {para.trim()}
            </p>
        ))
    }

    if (!faqSection.length) return null

    return (
        <>
            {faqSection.map((section, sectionIndex) => (
                <div key={sectionIndex}>

                    {/* HEADING */}
                    {section.heading && (
                        <h2 className="text-lg lg:text-xl text-black font-normal my-6">
                            {section.heading}
                        </h2>
                    )}

                    {/* FAQ LIST */}
                    <div className="space-y-4">
                        {section.faqs?.map((faq, i) => {
                            const uniqueIndex = `${sectionIndex}-${i}`
                            const isOpen = open === uniqueIndex

                            return (
                                <div key={uniqueIndex} className="bg-white p-4 xl:p-8 rounded border border-[#E6E6E6] overflow-hidden">
                                    <button
                                        onClick={() => toggle(uniqueIndex)}
                                        className="w-full text-left font-medium leading-7 flex justify-between items-center"
                                    >
                                        {faq.q}
                                        <span className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                                            <DropdownArrow />
                                        </span>
                                    </button>

                                    <div
                                        ref={el => contentRefs.current[uniqueIndex] = el}
                                        style={{
                                            maxHeight: isOpen
                                                ? contentRefs.current[uniqueIndex]?.scrollHeight + "px"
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
            ))}
        </>
    )
}

export default Faqs
