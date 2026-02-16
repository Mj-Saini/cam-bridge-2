import CommonBtn from "../common/CommonBtn"
import { ExploreFundIcon, RightArrowIcon } from "../common/Icons"
import Recommended from "../common/Recommended"
import Resources from "../common/Resources"
import ExploreStrip from "./ExploreStrip"
import ProductsCard from "./ProductsCard"

const ProductContent = ({
    intro,
    exploreStrip,
    journeyStrip,
    resources,
    recommended,
}) => {
    return (
        <div className="flex flex-col gap-6 xl:px-3">

            {/* ================= INTRO ================= */}
            <div className=" py-3 xl:py-6 ">
                <div className="flex flex-col xl:flex-row justify-between xl:gap-6">
                    <div >
                        <h2 className="text-xl xl:text-2xl font-semibold mb-3">{intro.heading}</h2>
                        {intro.text.map((p, i) => (
                            <p key={i} className="ff_assistant text-xl xl:text-2xl font-light leading-relaxed text-black mb-4">{p}</p>
                        ))}
                    </div>
                    <div>
                        <CommonBtn
                            label={intro.buttonText}
                            to={intro.buttonLink}
                            icon={<RightArrowIcon className="text-black group-hover:text-white" />}
                            variant="transparent"
                            className="rounded-0 py-2 lg:py-3 text-lg lg:text-xl leading-[100%] font-semibold whitespace-nowrap border-black text-black" />

               </div>
                </div>
            </div>

            {/* ================= GREEN STRIP ================= */}
         
            <ProductsCard exploreStrip={exploreStrip } />

            {/* ================= BLACK STRIP ================= */}
            <ExploreStrip journeyStrip={journeyStrip} />

            {/* ================= RESOURCES + RECOMMENDED ================= */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Resources */}
                <Resources resources={resources} />

                {/* Recommended Reads */}
                <Recommended recommended={recommended} />

            </div>

        </div>
    )
}

export default ProductContent
