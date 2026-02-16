import { RatingStartIcon } from "../common/Icons"

const PeerComparisonTable = ({ data }) => {
    return (
        <div className="bg-white">
            <h3 className="text-xl xl:text-2xl text-black font-normal">
                {data.heading}
            </h3>

            <p className="ff_assistant text-base xl:text-lg font-semibold text-[#4D4D4D] mt-2">
                {data.para}
            </p>

            <div className="overflow-x-auto border border-[#1314154D] p-4 xl:p-8 mt-4 xl:mt-8">
                <h3 className="text-xl xl:text-2xl text-black font-normal">
                    Peer Comparison
                </h3>

                <table className="w-full table-fixed text-sm mt-2">
                    <thead>
                        <tr className="text-left border-b border-[#D0D0D0]">
                            {data.headers.map((h, i) => (
                                <th
                                    key={i}
                                    className="py-3 xl:py-5 font-normal text-base xl:text-lg text-[#131415]"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {data.rows.map((row, i) => (
                            <tr key={i} className="border-b border-[#D0D0D0]">
                                {row.map((cell, j) => (
                                    <td
                                        key={j}
                                        className="py-3 xl:py-5 text-sm text-[#212121]"
                                    >
                                        <div className="flex items-center gap-2">
                                            {j === 1 && <span> <RatingStartIcon /></span>}<span>{cell}</span>
                                       </div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="ff_assistant text-xs text-[#4D4D4D] mt-3 xl:mt-6">{data.insight}</p>
            </div>

        </div>
    )
}

export default PeerComparisonTable
