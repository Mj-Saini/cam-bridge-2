

import { useEffect, useState } from "react"
import { sectionMapper } from "../utils/sectionMapper"
import { productDetailsData } from "../cms/productDetailsData"

const ProductDetails = () => {
    const [sections, setSections] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            setSections(productDetailsData.sections)
        }
        fetchData()
    }, [])

    return (
        <div className="pt-25 lg:pt-40">
            {sections.map((section) => {
                const SectionComponent = sectionMapper[section.__component]

                if (!SectionComponent) return null

                return <SectionComponent key={section.id} {...section} />
            })}
        </div>
    )
}



export default ProductDetails
