import { DropdownArrow, NextArrowIcon } from "../common/Icons"
import Recommended from "../common/Recommended"
import Resources from "../common/Resources"

const RightInfoPanel = ({ resources, recommended, faqs }) => {
    return (
        <div className="space-y-6">

            <Resources resources={resources} />

            <Recommended recommended={recommended} />

            <div className="bg-white p-4 rounded border border-[#A8A8A8]">
                <h3 className="ff_assistant text-base leading-6 font-semibold mb-3">What You Might Be Wondering</h3>
                {faqs.map((f, i) => (
                    <div key={i} className="flex justify-between items-center">
                        <p  className="ff_assistant font-normal text-sm leading-6 border-b border-[#E5E5E5] py-3">{f}</p>
                        <span><NextArrowIcon /></span>
                    </div>
                ))}
            </div>

        </div>
    )
}


export default RightInfoPanel
