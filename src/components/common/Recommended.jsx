import React from 'react'

const Recommended = ({ recommended }) => {
  return (
      <div className="bg-white p-4 rounded border border-[#A8A8A8]">
          <div className="flex justify-between items-center gap-5">
              <h4 className="ff_assistant text-sm font-semibold leading-5.25 ">Recommended Reads</h4>
              <span className="ff_assistant text-[#4D4D4D] cursor-pointer text-[10px]">view more</span>
          </div>
          {recommended.map((item, i) => (
              <div key={i} className={`flex gap-3  mt-3 xl:mt-6 group cursor-pointer  ${i == recommended.length - 1 ? "" : "border-b border-[#E5E5E5] pb-3 xl:pb-6 "}`}>

                  {/* Thumbnail */}
                  <img
                      src={item.img}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded shadow-sm"
                  />

                  <div className="flex-1">
                      {/* Badges */}
                      <div className="flex gap-2 mb-2 flex-wrap">
                          <span className="text-[8px] ff_assistant border border-[#097EEB] text-black p-1 leading-[100%] rounded">
                              {item.category}
                          </span>
                          <span className="text-[8px] ff_assistant border border-[#097EEB] text-black p-1 leading-[100%] rounded">
                              {item.readTime}
                          </span>
                      </div>

                      {/* Title */}
                      <p className="ff_assistant font-normal text-sm text-black leading-[100%] group-hover:text-[#85613F] transition mt-3">
                          {item.title}
                      </p>

                      {/* Subtitle */}
                      <p className="ff_assistant text-[10px] text-black mt-0.5">
                          {item.subtitle}
                      </p>
                  </div>
              </div>
          ))}
      </div>
  )
}

export default Recommended
