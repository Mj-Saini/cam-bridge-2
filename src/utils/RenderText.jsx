import React from "react"

export const renderRichText = (text) => {
    if (!text) return null

    const parts = text.split(/<highlight>|<\/highlight>/)

    return parts.map((part, index) => {
        if (index % 2 === 1) {
            return (
                <span key={index} className="text_gradient font-normal">
                    {part.trim()}
                </span>
            )
        }
        return <span key={index}>{part}</span>
    })
}
