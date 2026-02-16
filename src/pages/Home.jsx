

import { useEffect, useState } from "react"
import { sectionMapper } from "../utils/sectionMapper"
import { secData } from "../cms/homeData"

const Home = () => {
    const [sections, setSections] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            setSections(secData.sections)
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

export default Home
