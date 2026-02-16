
import { Link } from "react-router-dom"
import { RightArrowIcon } from "./common/Icons"

const PreparedSolutionsSection = ({ heading, description, cards }) => {
    return (
        <section className="bg-white py-14 xl:py-20">
            <div className="custom_container px-5 mx-auto">

                {/* Header */}
                <div className="mb-6 xl:mb-10">
                    <h2 className="text_gradient text-2xl md:text-3xl xl:text-[40px] font-semibold mb-3 xl:mb-6">
                        {heading}
                    </h2>
                    <p className="ff_assistant font-light tracking-wider text-lg md:text-xl xl:text-[28px] leading-[140%] text-black">
                        {description}
                    </p>
                </div>

                {/* Image Cards */}
                <div className="grid md:grid-cols-2 gap-6 xl:gap-8">
                    {cards.map((card, i) => (
                        <Link
                            key={i}
                            to={card.link}
                            className="group relative overflow-hidden rounded-lg"
                        >
                            {/* Background Image */}
                            <img
                                src={card.image}
                                alt={card.title}
                                className="w-full h-72 xl:h-96 object-cover transition duration-500 group-hover:scale-105"
                            />

                            {/* Top Right Arrow */}
                            <RightArrowIcon className="absolute top-5 right-5 text-white opacity-80 group-hover:translate-x-1 transition" />

                            {/* Glass Overlay Content */}
                            <div className="absolute bottom-6 left-6 right-6 bg-black/40 backdrop-blur-md border border-white/20 rounded-md p-4 xl:p-6 text-white">
                                <h3 className="text-xl xl:text-2xl font-semibold text-white mb-3">
                                    {card.title}
                                </h3>
                                <p className="ff_assistant text-lg xl:text-xl text-white ">
                                    {card.desc}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default PreparedSolutionsSection
