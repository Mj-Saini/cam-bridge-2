
import kotak from "../assets/images/png/kotak.png"

export const productDetailsData = {
    sections: [
        {
            __component: "sections.fundHeader",
            id: 1,
            fundLogo: kotak,
            fundName: "Kotak Infrastructure & Economic Reform Fund",

            /* NAV */
            nav: "₹65.46",
            navChange: "+0.17%",   // 👈 ADD THIS
            navDate: "NAV as of Mar 04, 2024",

            /* Returns */
            returnValue: "19.35% p.a.",
            returnLabel: "Returns since inception",

            /* Highlights */
            highlights: [
                { icon: "performance", text: "Consistent performance", locked: false },
                { icon: "expense", text: "Lowest expense ratio", locked: false },
                { icon: "expense", text: "Lowest expense ratio", locked: true },
                { icon: "expense", text: "Lowest expense ratio", locked: true },
                { icon: "expense", text: "Lowest expense ratio", locked: true },
                { icon: "expense", text: "Lowest expense ratio", locked: true },
            ],

            /* Locked cards */
            lockedCards: [
                { title: "Fund Risk Meter" },
                { title: "Category Rank" },
                { title: "Expense Comparison" }
            ]
        },
        {
            __component: "sections.fundHistory",
            id: 2,
            title: "Historical NAV & Returns",
            ranges: ["1Y", "3Y", "5Y", "All"],
            activeRange: "1Y",
            legend: [
                { label: "This Fund", color: "#097EEB" },
                { label: "Category Average", color: "#D37C3E" }
            ],
            chartData: {
                "1Y": [
                    { name: "Checkpoint 1", fund: 40000, category: 18000 },
                    { name: "Checkpoint 2", fund: 45000, category: 28000 },
                    { name: "Checkpoint 3", fund: 60000, category: 45000 },
                    { name: "Checkpoint 4", fund: 85000, category: 75000 },
                    { name: "Checkpoint 5", fund: 70000, category: 67000 }
                ],
                "3Y": [{ name: "Checkpoint 1", fund: 40000, category: 18000 },
                { name: "Checkpoint 2", fund: 45000, category: 28000 },
                { name: "Checkpoint 3", fund: 60000, category: 45000 },
                { name: "Checkpoint 4", fund: 85000, category: 75000 },
                { name: "Checkpoint 5", fund: 70000, category: 67000 }],
                "5Y": [{ name: "Checkpoint 1", fund: 40000, category: 18000 },
                { name: "Checkpoint 2", fund: 45000, category: 28000 },
                { name: "Checkpoint 3", fund: 60000, category: 45000 },
                { name: "Checkpoint 4", fund: 85000, category: 75000 },
                { name: "Checkpoint 5", fund: 70000, category: 67000 }],
                "All": [{ name: "Checkpoint 1", fund: 40000, category: 18000 },
                { name: "Checkpoint 2", fund: 45000, category: 28000 },
                { name: "Checkpoint 3", fund: 60000, category: 45000 },
                { name: "Checkpoint 4", fund: 85000, category: 75000 },
                { name: "Checkpoint 5", fund: 70000, category: 67000 }]
            },
        },
        {
            __component: "sections.fundDetailsGrid",
            id: 3,

            /* ================= SCHEME DETAILS ================= */
            schemeDetails: {
                description:
                    "Short description Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                items: [
                    { label: "VRO", value: "244" },
                    { label: "Date of inception", value: "12/3/2004" },
                    { label: "Minimum investment", value: "SIP ₹1,000 & Lumpsum ₹3,000" },
                    { label: "Exit load", value: "1%" },
                    { label: "Fund size", value: "33k" },
                    { label: "Lock in", value: "No Lockin" },
                    { label: "Risk", value: "Very High", highlight: true },
                ],
            },

            /* ================= FUND ALLOCATION ================= */
            allocationChart: {
                chart: [
                    { name: "Financial", value: 30.46, color: "#7B5F7B" },
                    { name: "Technology", value: 18.09, color: "#9CA865" },
                    { name: "Services", value: 8.88, color: "#5C8B94" },
                    { name: "Chemicals", value: 8.55, color: "#2D3B3F" },
                    { name: "Construction", value: 8.17, color: "#D4A574" },
                    { name: "<XYZ>", value: 8.17, color: "#B8A084" },
                    { name: "<XYZ>", value: 8.17, color: "#9B8B9B" },
                    { name: "Other", value: 6.74, color: "#B5BA8F" },
                ],
                legend: [
                    { label: "Financial", value: 24 },
                    { label: "Technology", value: 18 },
                    { label: "Energy", value: 12 },
                    { label: "Industrials", value: 16 },
                    { label: "Other", value: 30 },
                ],
            },

            /* ================= MARKET CAP WEIGHTAGE ================= */
            marketCapChart: {
                chart: [
                    { label: "Giant Cap", value: 44.22, color: "#264F58" },
                    { label: "Large Cap", value: 26, color: "#83577B" },
                    { label: "Mid Cap", value: 21.45, color: "#FED05A" },
                    { label: "Small Cap", value: 6, color: "#B89653" },
                    { label: "Other", value: 3, color: "#5E6428" },
                ],
                legend: [
                    { label: "Giant Cap", value: 44.22, color: "#264F58" },
                    { label: "Large Cap", value: 26, color: "#83577B" },
                    { label: "Mid Cap", value: 21.45, color: "#FED05A" },
                    { label: "Small Cap", value: 6, color: "#B89653" },
                    { label: "Other", value: 3, color: "#5E6428" },
                ],
            },

            /* ================= PEER COMPARISON ================= */
            peerComparison: {
                heading: "Section Title",
                para: "Still figuring it out? These explainers help you choose with confidence.",
                headers: ["Fund Name", "Rating", "Risk", "Return", "CW Insight", "Expense Ratio"],
                rows: [
                    ["IV", "5", "12.9%", "5.42%", "15.42%", "1.24%"],
                    ["IV", "5", "12.9%", "5.42%", "15.42%", "1.24%"],
                    ["IV", "5", "12.9%", "5.42%", "15.42%", "1.24%"],
                ],
                insight:
                    "Insight: While performance has been strong, equity investing requires patience. Returns compound with time—and volatility.",
            },

            /* ================= ANALYST TAKE ================= */
            analystTake: {
                heading: "Analyst Take",
                para: "Still figuring it out? These explainers help you choose with confidence.",
                cards: [
                    {
                        title: "Strong earnings visibility",
                        desc: "The beginning matters more than you think. Small decisions now become big advantages later."
                    },
                    {
                        title: "Market cycle positioning",
                        desc: "The beginning matters more than you think. Small decisions now become big advantages later.",
                    },
                    {
                        title: "Sector rotation opportunity",
                        desc: "The beginning matters more than you think. Small decisions now become big advantages later.",
                    },
                ],
            },

            /* ================= RECOMMENDED READS ================= */
            recommendedReads: [
                {
                    title: "How To Pick Your First Fund?",
                    date: "Jul 24, 2025",
                    bg: "linear-gradient(295.17deg, #3C3968 0%, #100D2A 100%)",
                },
                {
                    title: "How To Pick Your First Fund?",
                    date: "Jul 24, 2025",
                    bg: "linear-gradient(350.27deg, #74316F 0%, #74316F 0%, #74316F 0.01%, #52284F 100%)",
                },
                {
                    title: "How To Pick Your First Fund?",
                    date: "Jul 24, 2025",
                    bg: "linear-gradient(170.27deg, #204C50 0%, #74316F 0%, #193E42 0.01%, #317277 100%)",
                },
            ],

            /* ================= RIGHT PANEL ================= */
            rightPanel: {
                riskCard: {
                    title: "Fund Risk Meter",
                    desc: "See how risky this fund is compared to category"
                },
                recommendedFunds: {
                    title: "Recommended Funds",
                    items: [
                        {
                            logo: kotak,
                            name: "Quant Infrastructure Fund",
                            returnText: "5Y return:",
                            returnValue: "37.74% p.a"
                        },
                        {
                            logo: kotak,
                            name: "Invesco India Infra Fund",
                            returnText: "5Y return:",
                            returnValue: "37.74% p.a"
                        },
                        {
                            logo: kotak,
                            name: "ICICI Prudential Infra Fund",
                            returnText: "5Y return:",
                            returnValue: "37.74% p.a"
                        }
                    ]
                },
                calculator: {
                    styles: [
                        { label: "SIP", active: true },
                        { label: "Lumpsum" }
                    ],
                    horizon: "5 Yrs",
                    amountOptions: [
                        { value: "5,000" },
                        { value: "10,000" },
                        { value: "25,000", active: true },
                        { value: "1,00,000" }
                    ],
                    result: {
                        invested: "3,00,000",
                        returns: "1,24,318",
                        total: "4,24,318"
                    }
                }
            }

        },

    ]
}

