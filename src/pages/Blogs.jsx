/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react"
import { blogData } from "../cms/blogData"
import { sectionMapper } from "../utils/sectionMapper"

const Blog = () => {
    const [sections, setSections] = useState([])

    useEffect(() => {
        setSections(blogData.sections)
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

export default Blog
