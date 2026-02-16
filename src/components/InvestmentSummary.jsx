const InvestmentSummary = ({ heading, cards }) => {
    return (
        <div>
            <h3 className="ff_assistant text-base xl:text-lg font-semibold text-black mb-4 mt-4 xl:mt-8 leading-8">
                {heading}
            </h3>

            <div className="grid md:grid-cols-3 gap-2">
                {cards.map((card, i) => (
                    <div key={i} className="bg-[#E6E6E6] rounded-lg p-2 xl:p-4">
                        <p className="ff_assistant font-normal text-black text-sm mb-2 leading-8">
                            {card.label}
                        </p>
                        <p
                            className={`ff_assistant text-xl xl:text-2xl font-bold leading-8 ${card.highlight ? "text-[#135530]" : "text-black"
                                }`}
                        >
                            {card.value}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default InvestmentSummary
