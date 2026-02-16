import CommonBtn from "../common/CommonBtn"
import { GoArrowIcon } from "../common/Icons"

const RecommendationCard = () => {
    return (
        <div className="bg-white gradient_border rounded p-3 xl:p-6">

            <h3 className="text-base xl:text-2xl text_gradient font-semibold">Our Recommendation</h3>

            <p className="ff_assistant font-normal text-sm md:text-base text-black py-2 xl:py-4 leading-relaxed">
                Starting early means even small contributions grow big. Increase by ₹5k/month now could add ₹30L+
            </p>

            <CommonBtn
                label="Save this Plan"
                icon={<GoArrowIcon />}
                variant="primary"
                className="px-6 py-3 rounded-md"
            />
        </div>
    )
}

export default RecommendationCard

