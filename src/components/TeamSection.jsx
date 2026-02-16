import CommonBtn from "./common/CommonBtn"
import { RightArrowIcon } from "./common/Icons"

const TeamSection = ({ heading, description, cta, members }) => {
    return (
        <section className="bg-[#FAF7F2] py-16 xl:py-24">
            <div className="custom_container px-5 mx-auto">

                {/* HEADER */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-5 xl:mb-8.5">
                    <div className="">
                        <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                            {heading}
                        </h2>
                        <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                            {description}
                        </p>
                    </div>

                    {cta && (
                        <div className="shrink-0">
                            <CommonBtn
                                label={cta.label}
                                to={cta.link}
                                variant="transparent"
                                                            icon={<RightArrowIcon className="text-[#85613F] group-hover:text-white" />}
                                className="border-[#8B6B47] text-[#8B6B47] px-6 py-3"
                            />
                        </div>
                    )}
                </div>

                {/* TEAM GRID */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2.5 lg:gap-5">
                    {members.map((member, i) => (
                        <div key={i} className="flex flex-col">

                            {/* IMAGE */}
                            <div className="bg-[#EDEDED] aspect-4/3 overflow-hidden mb-3 xl:mb-5">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale"
                                />
                            </div>

                            {/* INFO */}
                            <h3 className="text-xl lg:text-2xl xl:text-3xl font-normal text-black leading-9.5">
                                {member.name}
                            </h3>

                            <p className="text-sm leading-4.5 text-black my-2.5">{member.role}</p>

                            <p className="ff_assistant text-base xl:text-lg leading-5 text-black mt-2">
                                "{member.bio}"
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}


export default TeamSection
