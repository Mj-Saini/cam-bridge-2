import React from 'react'
import { ExploreProductIcon } from './Icons'

const Breadcrumb = ({path}) => {
  return (
    <>
          {/* Breadcrumb */}
          <h2 className="font-normal text-sm text-black flex gap-2 items-center leading-[100%]">
              <ExploreProductIcon /> / {path}
          </h2>
    </>
  )
}

export default Breadcrumb
