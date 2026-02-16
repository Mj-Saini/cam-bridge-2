import React from 'react'
import CommonBtn from '../common/CommonBtn'
import { RightArrowIcon } from '../common/Icons'

const ExploreStrip = ({ journeyStrip }) => {
  return (
    <>
          <div className="bg-[linear-gradient(290deg,#0F0F0F_0%,#0F0F0F_0.01%,#303030_100%)] text-white p-6 rounded">
              <h3 className="text-xl xl:text-2xl text-white font-normal">{journeyStrip.title}</h3>
              <p className="ff_assistant text-base font-light leading-relaxed text-white mt-2">{journeyStrip.desc}</p>

              <div className="grid md:grid-cols-3 gap-6 mt-3 xl:mt-6">
                  {journeyStrip.points.map((p, i) => (
                      <div key={i} className='border_top_gradient pt-2'>
                          <h4 className="font-normal text-base text-white mb-1 leading-8">{p.title}</h4>
                          <p className="font-normal text-xs text-white mb-1 leading-5.25">{p.desc}</p>
                      </div>
                  ))}
              </div>

              <div className='mt-6'>
                  <CommonBtn
                      label={journeyStrip.buttonText}
                      to={journeyStrip.buttonLink}
                      variant="transparent"
                      className="rounded-0 py-2 lg:py-3 text-lg lg:text-xl leading-[100%] font-normal whitespace-nowrap bg-white text-black" />

              </div>
              
              
          </div>
      </>
  )
}

export default ExploreStrip
