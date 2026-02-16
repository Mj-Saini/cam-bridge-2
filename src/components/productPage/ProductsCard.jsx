import React from 'react'
import { ExploreFundIcon, RightArrowIcon } from '../common/Icons'
import CommonBtn from '../common/CommonBtn'

const ProductsCard = ({ exploreStrip }) => {
  return (
      <div className="bg-[linear-gradient(170.27deg,#204C50_0%,#74316F_0%,#193E42_0.01%,#317277_100%)] text-white p-6 rounded">

          <div className="flex items-center justify-between gap-4">
              <span><ExploreFundIcon /></span>
              <CommonBtn
                  label={exploreStrip.buttonText}
                  to={exploreStrip.buttonLink}
                  icon={<RightArrowIcon className="text-white group-hover:text-white" />}
                  variant="transparent"
                  className="rounded-0 py-2 lg:py-3 text-lg lg:text-xl leading-[100%] text-white border-white font-semibold " />

          </div>
          <div className="mt-4 xl:mt-9">
              <h3 className="text-xl xl:text-2xl text-white font-semibold">{exploreStrip.title}</h3>
              <p className="ff_assistant text-xl xl:text-2xl font-light leading-relaxed text-white mt-3">{exploreStrip.desc}</p>
          </div>
      </div>
  )
}

export default ProductsCard
