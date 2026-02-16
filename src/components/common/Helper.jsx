
import { FbIcon, GrowthIcon, LinkedinIcon, ShortfallIcon, YouTubeIcon } from './Icons'


export const resourcesDropdown = [
    { name: "Blogs", path: "/blogs" },
    { name: "Guides", path: "/guides" },
    { name: "Market Updates", path: "/market-updates" },
]
export const exploreDropdown = [
    { name: "Products", path: "/products" },
    { name: "Products List", path: "/products-list" },
    { name: "Products Details", path: "/products-details" },
    { name: "configurator", path: "/configurator" },
    { name: "all Components", path: "/all-components" },
]

export const aboutDropdown = [
    { name: "Our Story", path: "/story" },
    { name: "Team", path: "/team" },
    { name: "Careers", path: "/careers" },
]


export const footerData = {
    seo: [
        {
            title: "Top Searched Schemes:",
            text: "Quant Small Cap Fund | Quant Infrastructure Fund | Quant Tax Plan | Axis Small Cap Fund | Quant Mid Cap Fund | Nippon India Small Cap Fund",
        },
        {
            title: "Popular Mutual Fund AMCs:",
            text: "SBI Mutual Fund | Mirae Asset Mutual Fund | Axis Mutual Fund | Aditya Birla Mutual Fund | PPFAS Mutual Fund | ICICI Prudential Mutual Fund | Nippon India Mutual Fund | Kotak Mutual Fund | Motilal Oswal Mutual Fund | All Mutual Fund Companies",
        },
        {
            title: "Important Tools & Calculators:",
            text: "SIP Calculator | Mutual Fund Calculator | Compare Mutual Funds | Mutual Funds NAV | Mutual Fund NAV History | Lumpsum Calculator | Income Tax Calculator | Compound Interest Calculator | Simple Interest Calculator | EMI Calculator | CAGR Calculator | All Tools & Calculators",
        },
        {
            title: "Learn More About Mutual Fund:",
            text: "About Mutual Funds | What is SIP | How to Invest in Mutual Funds | Types of Mutual Funds | SIP vs Mutual Fund | Mutual Fund Taxation | SIP vs Lumpsum | Read More About Mutual Funds",
        },
    ],

    menus: [
        {
            heading: "Menu",
            links: ["Our Partners", "Legal n Disclaimer", "Awards", "Contact us", "Help & Support"],
        },
        {
            heading: "Quicklink",
            links: ["Page 01", "Page 02", "Page 03", "Page 04", "Page 05"],
        },
    ],

    social: [
        { icon: <LinkedinIcon />, url: "#" },
        { icon: <FbIcon />, url: "#" },
        { icon: <YouTubeIcon />, url: "#" },
    ],
}


export const summaryMap = {
    strategy: [
        {
            title: "Retirement corpus needed by 2053",
            value: "₹ 4.5 Cr",
            note: "Monthly Expenses: Assuming 5% increase in expense each year",
            color: "text_gradient",
            border: "border-[#A8A8A8]",
        },
        {
            title: "Achievable with a monthly SIP of",
            value: "₹ 28,000",
            note: "Increases by 8% every year",
            color: "text-[#135530]",
            border: "border-[#A8A8A8]",
        },
    ],

    goal: [
        {
            title: "Retirement corpus needed by 2053",
            value: "₹ 3.1 Cr",
            note: "Monthly Expenses: Assuming 5% increase in expense each year",
            color: "text_gradient",
            border: "border-[#A8A8A8]",
        },
        {
            title: "Achievable with a monthly SIP of",
            value: "₹ 21,000",
            note: "Increases by 8% every year",
            color: "text-[#135530]",
            border: "border-[#A8A8A8]",
        },
    ],

    calculator: [
        {
            title: "Retirement corpus needed by 2053",
            value: "₹ 3.8 Cr",
            note: "Monthly Expenses: Assuming 5% increase in expense each year",
            color: "text_gradient",
            border: "border-[#A8A8A8]",
        },
        {
            title: "Achievable with a monthly SIP of",
            value: "₹ 25,000",
            note: "Increases by 8% every year",
            color: "text-[#135530]",
            border: "border-[#A8A8A8]",
        },
    ],
}




export const retirementStrategyData = [
    {
        icon:<GrowthIcon/>,
        heading: "Personalized Risk vs. Reward Advice",
        para:"At your current age, you can afford more equity exposure for higher growth.",
    },
    {
        icon: <ShortfallIcon />,
        heading: "Surplus/shortfall bar vs. desired lifestyle cost.",
        para:"At your current age, you can afford more equity exposure for higher growth. more",
    },
]


export const configuratorFaqData = [
    {
        heading: "What You Might Be Wondering",
        faqs: [
            {
                q: "Are mutual funds safe?",
                a: `A SIP calculator is an online tool that helps you calculate the potential returns from your systematic investment plan (SIP) investment. It provides an approximate future value of your investments based on factors like the investment amount, tenure, and expected rate of return.


                        Manually calculating SIP returns can be complicated, as each monthly contribution has a different holding period and, therefore, a different return rate.A SIP return calculator simplifies this process by automatically computing the estimated maturity amount.

                            However, actual returns may differ due to factors like market fluctuations, expense ratios, and exit loads.While a mutual fund SIP calculator does not account for these variables, it still offers a realistic estimate to help you plan you finances more effectively.`
            },

            {
                q: "What’s the minimum I can start with?",
                a: "It helps investors..."
            }, {
                q: "Can I withdraw money anytime?",
                a: `A SIP calculator is an online tool that helps you calculate the potential returns from your systematic investment plan (SIP) investment. It provides an approximate future value of your investments based on factors like the investment amount, tenure, and expected rate of return.


                        Manually calculating SIP returns can be complicated, as each monthly contribution has a different holding period and, therefore, a different return rate.A SIP return calculator simplifies this process by automatically computing the estimated maturity amount.

                            However, actual returns may differ due to factors like market fluctuations, expense ratios, and exit loads.While a mutual fund SIP calculator does not account for these variables, it still offers a realistic estimate to help you plan you finances more effectively.`
            },
        ]
    },
]
export const blogFaqData = [
    {
        heading: "All You Need To Know About SIP Calculator",
        faqs: [
            {
                q: "What is an SIP Calculator?",
                a: `A SIP calculator is an online tool that helps you calculate the potential returns from your systematic investment plan (SIP) investment. It provides an approximate future value of your investments based on factors like the investment amount, tenure, and expected rate of return.
  
  
                          Manually calculating SIP returns can be complicated, as each monthly contribution has a different holding period and, therefore, a different return rate.A SIP return calculator simplifies this process by automatically computing the estimated maturity amount.
  
                              However, actual returns may differ due to factors like market fluctuations, expense ratios, and exit loads.While a mutual fund SIP calculator does not account for these variables, it still offers a realistic estimate to help you plan you finances more effectively.`
            },

            {
                q: "How Can Cambridge Wealth's SIP Calculator Help You?",
                a: "It helps investors..."
            }, {
                q: "How Does the SIP Returns Calculator Work?",
                a: `A SIP calculator is an online tool that helps you calculate the potential returns from your systematic investment plan (SIP) investment. It provides an approximate future value of your investments based on factors like the investment amount, tenure, and expected rate of return.
  
  
                          Manually calculating SIP returns can be complicated, as each monthly contribution has a different holding period and, therefore, a different return rate.A SIP return calculator simplifies this process by automatically computing the estimated maturity amount.
  
                              However, actual returns may differ due to factors like market fluctuations, expense ratios, and exit loads.While a mutual fund SIP calculator does not account for these variables, it still offers a realistic estimate to help you plan you finances more effectively.`
            },
        ]
    },
]

export const configuratorNewLetterData = [
   {
        title: "Would you like to save a copy of this plan? Just enter your email address, and we'll send it straight to your inbox!",
        placeholder: "Enter your email"
    },
]
export const BlogNewsletterData = [
 {
                  title: "Want this guide as a PDF? Enter email.",
                  placeholder: "Enter your email"
              },
  
              
]