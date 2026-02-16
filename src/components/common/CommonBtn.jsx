import { Link } from "react-router-dom"

const variants = {
    primary: {
        className:
            "text-white bg-gradient-to-r from-[#85613F] to-[#C29B72]",
    },

    transparent: {
        className:
            "text-[#85613F] border border-[#85613F] " +
            "bg-[linear-gradient(115.17deg,#85613F,#C29B72)] " +
            "bg-no-repeat bg-[length:0%_100%] bg-left " +
            "hover:bg-[length:100%_100%] hover:text-white hover:border-transparent",
        arrowHover: "group-hover:animate-arrow",
    },
}

const CommonBtn = ({
    label,
    to,
    onClick,
    icon,
    variant = "primary",
    active = false,
    className = "",
}) => {
    const baseClasses =
        "group inline-flex items-center justify-between gap-4 px-4 " +
        "text-base font-medium leading-[100%] " +
        "transition-[background-size,color,border] duration-300 ease-out"

    const Variant = variants[variant]

    // 👇 ACTIVE STYLE OVERRIDE
    const activeClasses =
        variant === "transparent" && active
            ? "bg-[length:100%_100%] text-white border-transparent rounded!"
            : ""

    const content = (
        <>
            <span>{label}</span>

            {icon && (
                <span
                    className={`flex items-center ${variant === "transparent"
                            ? "group-hover:animate-[arrow-slide_0.4s_ease-out]"
                            : ""
                        }`}
                >
                    {icon}
                </span>
            )}
        </>
    )

    const Component = to ? Link : "button"
    const componentProps = to
        ? { to }
        : { type: "button", onClick }

    return (
        <Component
            {...componentProps}
            className={`${baseClasses} ${Variant.className} ${activeClasses} ${className}`}
        >
            {content}
        </Component>
    )
}

export default CommonBtn
