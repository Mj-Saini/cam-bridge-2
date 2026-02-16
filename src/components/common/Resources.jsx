import React from 'react'
import { GoArrowIcon, ResourcesIcon } from './Icons'

const Resources = ({ resources }) => {
  return (
      <div className="bg-white p-4 rounded border border-[#A8A8A8]">
                                <div className="flex justify-between items-center gap-5 mb-3 xl:mb-6">
                                    <h4 className="ff_assistant text-sm font-semibold leading-5.25 ">Handy Resources</h4>
                                    <span className="ff_assistant text-[#4D4D4D] cursor-pointer text-[10px]">view more</span>
                               </div>
                                {resources.map((res, i) => (
                                    <div key={i} className="flex justify-between items-center group mb-2.5 xl:mb-5 px-2 hover:text-[#85613F] cursor-pointer transition">
                                        <div className="flex gap-2.5 items-center">
                                            <ResourcesIcon />    {res}
                                        </div>
                                        <span> <GoArrowIcon /></span>
                                    </div>
                                ))}
                            </div>
  )
}

export default Resources
