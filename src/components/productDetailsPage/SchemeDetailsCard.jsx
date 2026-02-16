import { HighRiskIcon, InfoIcon, RatingStartIcon } from "../common/Icons"

const SchemeDetailsCard = ({ data }) => {
    return (
        <div className="bg-white border border-[#A8A8A8] rounded p-3 xl:p-6">
            <h3 className="text-xl xl:text-2xl text-black font-normal flex justify-between items-center">Scheme details <span><InfoIcon/></span></h3>
            <p className="ff_assistant text-lg xl:text-xl font-normal mt-2">{data.description}</p>

            <div className=" space-y-4 mt-3 xl:mt-6">
                {data.items.map((item, i) => (
                    <div key={i} className="flex justify-between py-2 text-sm border-b border-[#1314154D]">
                        <span className="text-black font-normal text-base xl:text-lg leading-6 tracking-[2%]">{item.label}</span>
                        <span className={` flex gap-1 items-center  text-base xl:text-lg ${item.highlight ? "" : "text-black font-normal "}`}>
                            {i ===  0 && (
                                <span className="mr-2 inline-flex">
                                    <RatingStartIcon />
                                </span>
                            )}
                            {i === data.items.length - 1 && (
                                <span className="mr-2 inline-flex">
                                    <HighRiskIcon />
                                </span>
                            )}
                            <span> {item.value}</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SchemeDetailsCard
