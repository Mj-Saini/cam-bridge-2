// headerConfig.js

export const headerConfig = [
    { paths: ["/"], variant: "home" },
    { paths: ["/blogs"], variant: "blogs", nav: "main" },
    { paths: ["/configurator"], variant: "configurator", nav: "main" },
    { paths: ["/products-details"], variant: "configurator", nav: "main" },
    { paths: ["/all-components"], variant: "configurator", nav: "main" },
]

export const navSets = {
    main: [
        { name: "Life Plans", path: "/life-plans" },
        { name: "Review My Folio", path: "/review-folio" },
        { name: "New to Investing", path: "/new-investing" },
        { name: "Founder’s Folio", path: "/founder-portfolio" },
        { name: "About Us", type: "dropdown", key: "about" },
        { name: "Resources", type: "dropdown", key: "resources" },
    ],

    home: [
        { name: "Explore", type: "dropdown", key: "explore" },
        { name: "Founder’s Folio", path: "/founder-portfolio" },
        { name: "About Us", type: "dropdown", key: "about" },
        { name: "Resources", type: "dropdown", key: "resources" },
        { name: "Review My Folio", path: "/review-folio" },
    ],

}
