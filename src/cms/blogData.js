import blogHeroImg from "../assets/images/png/blog-hero-img.png"
import articleImg from "../assets/images/png/feature-img1.png"
import rec1 from "../assets/images/png/recomanded1.png"
import rec2 from "../assets/images/png/recomanded2.png"
import rec3 from "../assets/images/png/recomended3.png"

export const blogData = {
    sections: [
        {
            __component: "sections.blogHero",
            id: 1,
            title: "Momentum Restored: What’s Supporting The Market Rebound",
            subtitle:
                "Not every top fund is the right one for your goals. We help you discover what works best for your life stage, needs, and comfort with risk",
            backgroundImage: blogHeroImg,
            categories: ["Market Outlook", "Equity", "Indian Economy"],
        },
        {
            __component: "sections.blogContent",
            id: 2,

            sideMenu: [
                { title: "Starting Out", desc: "Making that first move feels overwhelming." },
                { title: "Building Wealth", desc: "You've been saving and investing regularly. Now what?", active: true },
                { title: "Growing Families", desc: "Provide for your family and live your own life." },
                { title: "What You Might Be Wondering", desc: "Learn how to prepare for the unknown without living in fear." },
            ],

            intro: [
                { type: "heading", text: "Dear Investor," },
                { type: "paragraph", text: "You may be starting to see it in your own folio—the early signs of stability returning. After months of volatility, the market is showing more consistent momentum. Equity positions are beginning to recover, short-term rates are easing, and broader participation is quietly building underneath the surface." },
            ],

            featureImage: articleImg,

            article: {
                heading: "1. Macroeconomy: Stability as the Strategic Anchor",

                content: `
                <p><strong>Inflation at Multi-Year Lows, Enabling Growth Orientation</strong> Headline CPI inflation has moderated to 3.2% in April 2025—the lowest since mid-2019—driven by a sustained decline in food and fuel prices, and a broader easing in core inflation. This downtrend, aided by favourable supply-side conditions and a soft global commodity cycle, has allowed the RBI to shift its focus toward supporting growth. With full-year inflation now projected at 3.7%, monetary space has widened meaningfully. Importantly, inflation expectations—especially among rural households—have also cooled, pointing to improved sentiment at the grassroots.</p>

                <p><strong>Growth Anchored in Domestic Demand and Investment Revival</strong> Despite a fragile global environment, India’s real GDP is projected to grow at 6.5% in FY26. Rural consumption is benefiting from a strong Rabi harvest, improving FMCG volumes, and early signs of a favourable monsoon. On the urban side, rising discretionary spending, robust vehicle sales, and steady service activity are keeping demand resilient. Government-led capital expenditure continues to play a catalytic role—crowding in private investment and supporting construction, logistics, and core infrastructure. Early indicators such as steel and cement demand, order books, and import trends suggest that capacity expansion cycles are picking up pace.</p>

                <p><strong>External Stability Strengthens Macro Resilience</strong>  With US$691.5 billion in forex reserves, India is well-insulated against external volatility. The current account remains in check—supported by record-high services exports and stable remittances. The capital account, while volatile in parts, is underpinned by strong gross FDI inflows, especially into manufacturing, digital services, and energy infrastructure. India has also emerged as a top greenfield investment destination globally, particularly within the Global South. These factors not only cushion the currency but reinforce global investor confidence in India’s macro fundamentals.</p>
  `
            }
            ,
            

            resources: [
                "SIP Calculator",
                "See Which Fund Works Harder for You",
                "Compare Funds Tool",
                "Tax-Saving Mutual Funds",
            ],

            recommended: [
            
                {
                    img: rec1,
                    category: "Investment Outlook June’25",
                    readTime: "4 Min Read",
                    title: "Regaining Lost Ground: A steady rebound is",
                    subtitle: "What’s Supporting the Market Rebound",
                    link: "/blogs/regaining-lost-ground"
                },
                {
                    img: rec2,
                    category: "Investment Outlook July’25",
                    readTime: "5 Min Read",
                    title: "Momentum Restored",
                    subtitle: "What’s Supporting the Market Rebound",
                    link: "/blogs/momentum-restored"
                },
                {
                    img: rec3,
                    category: "Investment Outlook June’25",
                    readTime: "4 Min Read",
                    title: "Regaining Lost Ground: A steady rebound is",
                    subtitle: "What’s Supporting the Market Rebound",
                    link: "/blogs/regaining-lost-ground-2"
                },
            ],
        },
        
    ],
}
