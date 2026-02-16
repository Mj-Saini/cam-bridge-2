

import { useEffect, useState } from "react"
import { sectionMapper } from "../utils/sectionMapper"
import { otherData } from "../cms/otherPage"

const OtherPage = () => {
    const [sections, setSections] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            setSections(otherData.sections)
        }
        fetchData()
    }, [])

    return (
        <div className="pt-20">
            {sections.map((section) => {
                const SectionComponent = sectionMapper[section.__component]

                if (!SectionComponent) return null

                return <SectionComponent key={section.id} {...section} />
            })}
        </div>
    )
}

export default OtherPage
