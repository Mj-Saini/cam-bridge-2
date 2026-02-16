

import { useEffect, useState } from "react"
import { sectionMapper } from "../utils/sectionMapper"
import { productListData } from "../cms/productListData"

const ProductList = () => {
    const [sections, setSections] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            setSections(productListData.sections)
        }
        fetchData()
    }, [])

    return (
        <div>
            {sections.map((section) => {
                const SectionComponent = sectionMapper[section.__component]

                if (!SectionComponent) return null

                return <SectionComponent key={section.id} {...section} />
            })}
        </div>
    )
}


export default ProductList
