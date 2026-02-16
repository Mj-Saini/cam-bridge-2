import productListHeroImg from "../assets/images/png/product-list-hero-img.png"
import rec1 from "../assets/images/png/recomanded2.png"
import rec2 from "../assets/images/png/recomended3.png"
import bhartBond from "../assets/images/png/bhart-bond.png"
import kotak from "../assets/images/png/kotak.png"




export const productListData = {
    sections: [
        {
            __component: "sections.productListHero",
            id: 1,
            title: "Mutual Funds",
            subtitle: "There's always a better way forward. Let's find yours.",
            backgroundImage: productListHeroImg,
        },

        {
            __component: "sections.productListLayout",
            id: 2,

            filters: {
                applied: ["Recommended", "Top Rated"],
                categories: ["Equity", "Debt", "Hybrid", "International Equity", "Solution Oriented"],
                quick: [
                    {
                        label: "Recommended",
                        active: false,
                        lableStyling:"text_gradient"
                    },
                    { label: "Top Rated", 
                        active: true,
                        lableStyling:"text-[#135530]"
                    },
                ],
                minInvestment: 50000,
                advanced: [
                    "Fund Houses",
                    "Fund Option",
                    "Risk Level",
                    "Fund Size",
                ],
            },

            funds: [
                {
                    img: bhartBond,
                    name: "BHARAT Bond FOF - April 2031 Direct (G)",

                    tags: [
                        { label: "Recommended", style: "gray" },
                        { label: "Top Rated", style: "gray" },
                        { label: "Equity", style: "gray" },
                    ],
                    rating: [
                        { label: "CW Rating", style: "outline", icon: "lock" }
                    ],

                    stats: [
                        { value: "₹8,043 Cr", label: "AUM" },
                        { value: "₹500", label: "Min. Invest" },
                        { value: "12%", label: "XIRR", highlight: true },
                        { value: "₹18.25", label: "NAV (July 15)" },
                    ],
                },
                {
                    img: kotak,
                    name: "Kotak Infrastructure & Economic Reform Fund",

                    tags: [
                        { label: "Recommended", style: "gray" },
                        { label: "Top Rated", style: "gray" },
                     
                    ],
                    rating: [
                        { label: "CW Rating", style: "outline", icon: "lock" }
                    ],

                    stats: [
                        { value: "₹8,043 Cr", label: "AUM" },
                        { value: "₹500", label: "Min. Invest" },
                        { value: "12%", label: "XIRR", highlight: true },
                        { value: "₹18.25", label: "NAV (July 15)" },
                    ],
                    performingNote: ["This fund is performing on a high note"]
                },
            ],

            resources: [
                "SIP Calculator",
                "See Which Fund Works Harder for You",
                "Compare Funds Tool",
                "Tax-Saving Mutual Funds",
            ],

            recommended: [
                {
                    img: rec1,
                    title: "Momentum Restored",
                    category: "Investment Outlook June '25",
                    readTime: "4 Min Read",
                    subtitle: "What's Supporting the Market Rebound",
},
                {
                    img: rec2,
                    title: "Regaining Lost Ground",
                    category: "Investment Outlook June '25",
                    readTime: "4 Min Read",
                    subtitle: "What's Supporting the Market Rebound",
                },
            ],

            faqs: [
                "Does CAMS offer personal account at any point in time?",
                "What is E-Nach and how does it help with my investments?",
                "What is an E-mandate?",
            ],
        },
    ],
}
