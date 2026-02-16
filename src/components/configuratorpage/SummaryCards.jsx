const SummaryCards = ({ data = [] }) => {
    return (
        <div>
            <h2 className="ff_assistant text-[17.3px] text-black font-semibold pb-4">Summary </h2>
            <div className="grid md:grid-cols-2 gap-6">
                {data.map((card, i) => (
                    <div
                        key={i}
                        className={`bg-white border ${card.border} rounded-lg p-3 lg:p-6`}
                    >
                        <p className="ff_assistant font-normal text-base text-black">
                            {card.title}
                        </p>

                        <h3 className={`text-[32px] font-semibold my-3 xl:my-4 ${card.color}`}>
                            {card.value}
                        </h3>

                        <p className="ff_assistant font-normal text-base text-black">
                            {card.note}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SummaryCards
