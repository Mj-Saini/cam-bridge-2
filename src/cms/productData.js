import productHeroImg from "../assets/images/png/products-hero-img.png"

import rec1 from "../assets/images/png/recomanded2.png"
import rec2 from "../assets/images/png/recomended3.png"

export const productData = {
    sections: [
        {
            __component: "sections.productHero",
            id: 1,
            title: "Explore Products",
            subtitle:
                "There's always a better way forward. Let's find yours.",
            backgroundImage: productHeroImg,
            
        },
        /* ================= LAYOUT SECTION ================= */
        {
            __component: "sections.productLayout",
            id: 2,

            /* LEFT SIDEBAR */
            categories: [
                {
                    title: "Growth & Equity",
                    items: [
                        "Mutual Funds",
                        "International Stocks / Equities",
                        "Private Equity",
                        "Defensive Equity",
                        "Small Case",
                        "Latest IPOs",
                    ],
                },
                {
                    title: "Fixed Income & Stable Returns",
                    items: ["Fixed Deposits", "Bonds", "Structured Credit"],
                },
                {
                    title: "Specialized & Alternative Investments",
                    items: ["Digital Gold", "Invoice Discounting"],
                },
            ],

            /* TOP CONTENT */
            intro: {
                heading: "What is a Mutual Fund?",
                text: [
                    "A mutual fund pools money from multiple investors and invests it across stocks, bonds, or other assets.",
                    "Whether you're starting your first SIP or diversifying your portfolio, mutual funds give you access to expert-managed investments.",
                ],
                buttonText: "Learn More",
            },

            /* GREEN STRIP */
            exploreStrip: {
                title: "Explore Mutual Funds That Fit Your Approach",
                desc: "Explore a wide range of mutual funds across equity, debt, hybrid, and sectoral categories. Filter by returns, risk level, or investment horizon to see what fits your strategy.",
               
                buttonText: "Explore Funds",
                buttonLink: "/explore Funds",
            },

            /* BLACK STRIP */
            journeyStrip: {
                title: "Find the Fund That's Right for You",
                desc:"Invest with a Purpose. No more guessing. We help you find the right mutual fund by focusing on what matters to you.",
                points: [
                    {
                        title: "Discover Your Goals",
                        desc: "Start your search based on what you're truly working towards",
                    },
                    {
                        title: "Learn as You Go",
                        desc: "Understand different fund types with clear explanations",
                    },
                    {
                        title: "Compare & Choose",
                        desc: "Put funds side-by-side to compare returns & risk",
                    },
                ],
                buttonText: "Start Your Investment Journey",
            },

            /* RESOURCES */
            resources: [
                "SIP Calculator",
                "See Which Fund Works Harder for You",
                "Compare Funds Tool",
                "Tax-Saving Mutual Funds",
            ],

            /* RECOMMENDED */
            recommended: [
                {
                    img: rec1,
                    category: "Investment Outlook June '25",
                    readTime: "4 Min Read",
                    title: "Equity vs Debt: Which Mutual Fund Suits You?",
                    subtitle: "What's Supporting the Market Rebound",
                },
                {
                    img: rec2,
                    category: "Investment Outlook June '25",
                    readTime: "4 Min Read",
                    title: "5 Common Mistakes New Investors Make",
                    subtitle: "What's Supporting the Market Rebound",
                },
            ],
        },
    ],
}
