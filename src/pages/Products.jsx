

import { useEffect, useState } from "react"
import { sectionMapper } from "../utils/sectionMapper"
import { productData } from "../cms/productData"

const Products = () => {
    const [sections, setSections] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            setSections(productData.sections)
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


export default Products
