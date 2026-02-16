import productHeroImg from "../assets/images/png/products-hero-img.png"
import trophy from "../assets/images/png/milestone-img.png"
import team1 from "../assets/images/png/team1.png"
import team2 from "../assets/images/png/team2.png"
import team3 from "../assets/images/png/team3.png"
import infoImg1 from '../assets/images/png/info-img1.jpg'
import infoImg2 from '../assets/images/png/info-img2.png'
import infoImg3 from '../assets/images/png/info-img3.png'
import emergencyFund from '../assets/images/png/ready-img.png'

import heroBgImg from '../assets/images/webp/hero-img.webp'
import ImgCarousel from '../assets/images/png/img-carousel.png'
import testimonialSingle from '../assets/images/png/single-testimonial-img.png'
import guidenceImg from '../assets/images/png/guidence-img.png'
import standTodayImg from '../assets/images/png/stand-today-img.png'
import teamImg from '../assets/images/png/team-right-img.png'

import  retirementImg1 from '../assets/images/png/retirement-img1.jpg'
import retirementImg2 from '../assets/images/png/retirement-img2.jpg'
import retirementImg3 from '../assets/images/png/retirement-img3.jpg'
import retirementImg4 from '../assets/images/png/retirement-img4.jpg'


export const otherData = {
    sections: [
     {
                __component: "sections.hero",
                id: 1,
                title: "The journey behind was tough. The one ahead can be simpler.",
                subtitle: "CMS driven with Strapi",
                buttonText: "Get Started",
                buttonLink: "/contact",
                Image: {
                    url: heroBgImg,
                    alt: "Hero background"
                }
        },
        
            {
                __component: "sections.imgCarousel",
                id: 2,
                "layout": "imageLeft",
                description: [
                    "Life rarely follows a straight path. That’s why we at <highlight>Cambridge Wealth</highlight> build investment strategies that adapt as your needs and priorities evolve."
                ],
                buttonText: "How Can We Help You ",
                buttonLink: "/contact",
                showButton: true,
                
                Image: {
                    url: ImgCarousel,
                    alt: "carousel image"
                },
            },
            {
                __component: "sections.singleTestimonial",
                id: 3,
                heading: `It's hard to find investment consultants who keep your financial interests at heart. <highlight>  Cambridge Wealth has done just that for me.</highlight>`,
    
                Image: {
                    url: testimonialSingle,
                    alt: "testimonial image"
                },
    
    
            },
            {
                __component: "sections.infoAction",
                id: 4,
    
                heading: "A Portfolio That’s Truly Yours",
                subheading: "Every person's path is different and so should be the approach.",
                
                buttonText: "Let's Get Started",
                buttonLink: "/contact",
                layout: "bottom",
                cards: [
                    {
                        title: "Family Comes First",
                        description: "Secure for your children. Make decisions based on what's right and what works best for you.",
                        overlayStyling: 'bg-[#3B5F7599] backdrop-blur-3xl',
                        image: {
                            url: infoImg1,
                            alt: "Family walking on beach"
                        }
                    },
                    {
                        title: "Your Time, Your Choice",
                        description: "Step back when you want to. Pursue what you love stress free.",
                        overlayStyling: 'bg-[#EBB58733] backdrop-blur-3xl',
    
                        image: {
                            url: infoImg2,
                            alt: "Beach sunset"
                        }
                    },
                    {
                        title: "Peace of Mind",
                        description: "Focus on what matters. Feel confident about tomorrow.",
                        overlayStyling: 'bg-[#57855599] backdrop-blur-3xl',
                        image: {
                            url: infoImg3,
                            alt: "Forest road"
                        }
                    }
                ]
            },
            {
                __component: "sections.iconLinear",
                id: 5,
    
                heading: "Clarity In Every Decision",
                subheading:
                    "At Cambridge Wealth, we empower your decisions. Our methodology is designed to bring you clarity and drive exceptional results",
    
                buttonText: "Explore How We Work",
                buttonLink: "/contact",
    
                features: [
                    {
                        title: "Fundamental Analysis",
                        description:
                            "We look past market noise to understand the lasting value of every investment.",
                        icon: "analysis"
                    },
                    {
                        title: "Risk Assessment",
                        description:
                            "Your risk comfort defines the path. We build portfolios that grow with confidence, without stretching beyond what feels right.",
                        icon: "risk"
                    },
                    {
                        title: "Performance Evaluation",
                        description:
                            "Life changes, markets shift. We monitor and adjust so your plan always keeps pace with your future.",
                        icon: "performance"
                    }
                ]
            },
            {
                __component: "sections.imgCarousel",
                id: 6,
                heading: "Guidance You Can Count On",
                layout: "imageLeft",
                description: [
                    "Your journey deserves more than one-size-fits-all solution.",
                    "Our expert-led approach combines research, discipline, and active monitoring. So you don’t just invest, you invest with approach you can trust."
                ],
                buttonText: "Explore Possibilities",
                buttonLink: "/contact",
                Image: {
                    url: guidenceImg,
                    alt: "carousel image"
                },
            },
    
            {
                __component: "sections.infoAction",
                id: 7,
    
                heading: "Loved and Trusted by Many",
                subheading: "Real stories from families who found what you're looking for.",
                showButton: false,
                layout: "bottom",
                cards: [
                    {
                        title: "Yash Bhanage,",
                        description: "Founder, The Bombay Canteen",
                        //  overlayStyling: 'bg-[#3B5F7599]',
                        topLine: true,
                        headingStyling: "text-xl! lg:text-xl! font-semibold!",
                        imgParentStyling: "h-100 2xl:h-150",
                        //  image: {
                        //      url: infoImg1,
                        //      alt: "Family walking on beach"
                        //  }
                    },
                    {
                        title: "Priyanka Das,",
                        description: "Founder, Priyanka Kid's Photography",
                        //  overlayStyling: 'bg-[#EBB58733]',
                        topLine: true,
                        headingStyling: "text-xl! lg:text-xl! font-semibold!",
                        imgParentStyling: "h-100 2xl:h-150",
                        //  image: {
                        //      url: infoImg2,
                        //      alt: "Beach sunset"
                        //  }
                    },
                    {
                        title: "Rutuja Autade,",
                        description: "Sr. Designer, Springer Nature",
                        //  overlayStyling: 'bg-[#57855599]',
                        topLine: true,
                        headingStyling: "text-xl! lg:text-xl! font-semibold!",
                        imgParentStyling: "h-100 2xl:h-150",
                        //  image: {
                        //      url: infoImg3,
                        //      alt: "Forest road"
                        //  }
                    }
                ]
            },
            {
                __component: "sections.imgCarousel",
                id: 8,
                heading: "Test Where You Stand Today",
                layout: "imageLeft",
                description: [
                    "What worked yesterday may not work tomorrow. ",
                    "Our WealthScope Pro review helps you find hidden risks, identify missed opportunities, and ensure your money is always working as hard as you are."
                ],
                buttonText: "Review My Portfolio ",
                buttonLink: "/contact",
                Image: {
                    url: standTodayImg,
                    alt: "carousel image"
                },
            },
            {
                __component: "sections.experienceStats",
                id: 9,
    
                heading: "100+ years of Cumulative Experience",
    
                description:
                    "Our in-depth understanding and command of the key variables that drive financial markets has earned us a special place in the industry, and among our clients. Cambridge Wealth inspires trust and reliability, and our work and its recognition speak for themselves.",
    
                stats: [
                    { value: "1200+", label: "Investors" },
                    { value: "₹1000 cr", label: "Assets Under Management" },
                    { value: "7000+", label: "Products Offered" },
                    { value: "5+", label: "Awards" }
                ]
            },
            {
                __component: "sections.imgCarousel",
                id: 10,
                heading: "From a Team That Has Done It Before",
                "layout": "imageRight",
                description: [
                    "Navigating complex markets requires more than just theory, it demands proven experience",
                    "Our team comprises seasoned professionals who have successfully steered wealth through diverse economic cycles, delivering consistent results where it truly counts. ",
                    'This deep, collective expertise means your wealth is in hands that have not just seen it all, but have consistently excelled.',
                ],
                buttonText: "Review My Portfolio ",
                buttonLink: "/contact",
                Image: {
                    url: teamImg,
                    alt: "carousel image"
                },
            },
        {
            __component: "sections.otherHero",
            id: 11,
            title: "Explore Products",
            subtitle:
                "There's always a better way forward. Let's find yours.",
            backgroundImage: productHeroImg,
            
        },
        {
            __component: "sections.altInvestGrid",
            id: 12,

            left: {
                heading: "Beyond Public Markets, Where The Ultra-Rich Find Edge",
                text: "You don’t need to become a full-time investor to apply professional strategies. With Cambridge Wealth, you get:",
            },

            cards: [
                {
                    title: "Private Equity & Co-Investments",
                    desc: "Direct deals bypass traditional high-fee funds.",
                    icon: "growth",
                    span: "full", // 👈 top card full width

                },
                {
                    title: "Commercial Real Estate",
                    desc: "Assets like offices or data centers deliver consistent returns and inflation protection.",
                    span: "half",
                },
                {
                    title: "Alternative Investments",
                    desc: "Niche assets, like marinas, whiskey barrels, or spectrum, offer uncorrelated returns.",
                    span: "half",
                },
            ],
        },
        {
            __component: "sections.quickSnapshot",
            id: 13,

            left: {
                heading: "A Quick Snapshot",
                text: "You're not alone in wondering about these things. These are the real questions we hear from people just like you",
            },

            table: {
                headers: ["Feature", "DIY Investing", "Expert-Guided (Expert / Robo / Human)"],
                rows: [
                    {
                        feature: "Cost",
                        diy: "Lower (no Expert fees)",
                        expert: "Higher, but may pay off in outcomes",
                    },
                    {
                        feature: "Control",
                        diy: "Full autonomy",
                        expert: "Guided with expert filtration",
                    },
                    {
                        feature: "Emotional Buffer",
                        diy: "You're your only filter",
                        expert: "Experts help keep you objective",
                    },
                    {
                        feature: "Time Requirement",
                        diy: "High (self-research)",
                        expert: "Low (managed for you)",
                    },
                    {
                        feature: "Scope",
                        diy: "Limited to investing",
                        expert: "Covers tax, retirement, estate, and more",
                    },]
        }
        },
        {
            __component: "sections.milestones",
            id: 14,

            heading: "Milestones Of Trust & Excellence",

            items: [
                {
                    image: trophy, // key from icon/image map
                    title: "Edelweiss Business Cycle Fund",
                    desc: "The Financial Experts Day Awards, hosted by Edelweiss, takes place on March 31st each year. This prestigious event recognizes outstanding achievements in the financial expert sector, celebrating the dedication and expertise of professionals in the field. Attendees can look forward to insightful discussions, networking opportunities, and the chance to honor those who have made significant contributions to financial expert services.",
                    date: "31st March 2025",
                    views: "25k views"
                },
                {
                    image: trophy,
                    title: "Canara Robeco Multi Asset Allocation Fund NFO",
                    desc: "The Canara Robeco Multi Asset Allocation Fund is set to launch its New Fund Offer (NFO) on May 30th. This fund aims to provide a valuable contribution to investors by diversifying their portfolios across multiple asset classes. By strategically allocating assets, it seeks to balance risk and return, making it an appealing option for those looking to enhance their investment strategies. Don’t miss this opportunity to be part of this innovative investment solution!",
                    date: "31st March 2025",
                    views: "25k views"
                },
                {
                    image: trophy,
                    title: "TATA Mutual Fund",
                    desc: "TATA Mutual Fund has achieved an extraordinary milestone by reaching a significant Asset Under Management (AUM) benchmark in the second quarter of FY25. This accomplishment not only reflects the trust and confidence of investors but also underscores our commitment to delivering exceptional financial solutions. As we continue to grow, we remain dedicated to providing innovative investment opportunities that cater to the diverse needs of our clients.",
                    date: "31st March 2025",
                    views: "25k views"
                }
            ]
        },
        {
            __component: "sections.promiseTiles",
            id: 15,

            left: {
                heading: "Our Promise: You First",
                text: "When you work with us, this is what you can count on:"
            },

            tiles: [
                {
                    icon: "portfolio",
                    text: "Portfolios tailored to your aspirations, not market trends."
                },
                {
                    icon: "research",
                    text: "A 48-point research process that keeps bias out of decisions."
                },
                {
                    icon: "flexible",
                    text: "Flexible plans that adapt as your life changes."
                },
                {
                    icon: "counsellor",
                    text: "A counsellor who explains with empathy, not jargon."
                }
            ]
        },
        {
            __component: "sections.teamShowcase",
            id: 16,

            heading: "From a Team who has done this before",

            description:
                "We've learned that successful wealth building is all about creating a resilient plan that can adapt effectively to the unique changes your life and pivot with the shifts in the economic landscape.",

            cta: {
                label: "Meet the Team",
                link: "/team"
            },

            members: [
                {
                    image: team1,
                    name: "Chinmay Kulkarni",
                    role: "Business Lead",
                    bio: "I bring to the table over four years of fintech + financial customer experience, and am passionate about product strategy + impact"
                },
                {
                    image: team2,
                    name: "Aaditya Kaushik",
                    role: "Business Lead",
                    bio: "I bring to the table over four years of fintech + financial customer experience, and am passionate about product strategy + impact"
                },
                {
                    image: team3,
                    name: "Sangeeta Bhagwat",
                    role: "Business Lead",
                    bio: "I bring to the table over four years of fintech + financial customer experience, and am passionate about product strategy + impact"
                }
            ]
        },
        {
            __component: "sections.howItWorks",
            id: 17,

            heading: "How It Works",
            intro:
                "You've built something real. You've taken risks, made decisions under uncertainty, and played the long game. Now, you're not looking for excitement. You're looking for stewardship clarity. For a partner who respects your capital as much as you do. Not just as a way to grow, but as a way to protect, provide, and endure.",

            videoPlaceholder: true, // left block

            steps: [
                {
                    title: "Download the app Import your folio Run the Analysis",
                    desc: "Our framework scans across return quality, risk posture, contribution trends, and market signals. Receive insights. Clear, jargon-free takeaways. What's working, what's not, and where to realign.",
                    expanded: true
                },
                {
                    title: "Here's a clearer view of your folio",
                    expanded: false
                },
                {
                    title: "Find out lost gains and improve performance",
                    expanded: false
                }
            ]
        },
        {
            __component: "sections.processSteps",
            id: 18,

            heading: "A Transparent Process, Every Step Of The Way",

            description: "Your investment personality shapes everything:",

            steps: [
                {
                    title: "Step 1 – Understand You",
                    text: "We start with your goals, priorities, and risk tolerance.",
                    icon: "profile"
                },
                {
                    title: "Step 2 – Design Your Plan",
                    text: "Using our proprietary 48-point evaluation framework, we select investments aligned with your objectives.",
                    icon: "chart"
                },
                {
                    title: "Step 3 – Guide & Monitor",
                    text: "We track, review, and adjust your portfolio as life and markets evolve.",
                    icon: "handshake"
                },
                {
                    title: "Step 4 – Keep You Informed",
                    text: "From monthly outlooks to on-demand insights, you’ll always know where you stand.",
                    icon: "user"
                }
            ]
        },

         {
             __component: "sections.InfoActionFullSlider",
                    id: 19,
        
                    heading: "A Portfolio That’s Truly Yours",
                    subheading: "Every person's path is different and so should be the approach.",
        
             showButton: true,
                    buttonText: "Let's Get Started",
             buttonLink: "/contact",
             bottombuttonText: "See My Retirement Number",
              bottombuttonLink: "/retirement-calculator",
             layout: "full",
                    cards: [
                        {
                            title: "Personalised",
                            description: "Your retirement corpus is calculated based on age, lifestyle, and savings.",
                            overlayStyling: 'bg-[#3B5F7599] backdrop-blur-3xl',
                            headingStyling: "text-xl! lg:text-xl! font-semibold!",
                            image: {
                                url: retirementImg1,
                                alt: "Family walking on beach"
                            }
                        },
                        {
                            title: "Inflation-Proof",
                            description: "Portfolios built to grow faster than rising costs.",
                            overlayStyling: 'bg-[#EBB58733] backdrop-blur-3xl',
                            headingStyling: "text-xl! lg:text-xl! font-semibold!",
                            image: {
                                url: retirementImg2,
                                alt: "Beach sunset"
                            }
                        },
                        {
                            title: "Flexible",
                            description: "No lock-ins — adapt your plan as life changes.",
                            overlayStyling: 'bg-[#57855599] backdrop-blur-3xl',
                            headingStyling: "text-xl! lg:text-xl! font-semibold!",
                            image: {
                                url: retirementImg3,
                                alt: "Forest road"
                            }
                        },
                        {
                            title: "Monitored",
                            description: "Regular reviews keep your goals on track.",
                            overlayStyling: 'bg-[#57855599] backdrop-blur-3xl',
                            headingStyling: "text-xl! lg:text-xl! font-semibold!",
                            image: {
                                url: retirementImg4,
                                alt: "Forest road"
                            }
                        }
                    ]
        },
        {
            __component: "sections.growthEquity",
            id: 20,
            heading: "Growth & Equity",
            description:
                "If you want your wealth to grow aggressively and don’t mind market ups and downs, growth solutions put you in the driver’s seat of dynamic opportunities. Compared to fixed income products, these carry higher risk but offer stronger long-term appreciation.",
            items: [
                {
                    title: "Mutual Funds",
                    desc: "Professionally managed diversification across sectors.",
                    link: "/mutual-funds",
                    accentColor: "#097EEB",
                },
                {
                    title: "Equity Funds & International Equities",
                    desc: "Tap into global growth stories.",
                    link: "/equities",
                    accentColor: "#7B61FF",
                },
                {
                    title: "Private Equity",
                    desc: "Regular income from government and corporate debt.",
                    link: "/private-equity",
                    accentColor: "#FFA800",
                },
                {
                    title: "Defensive Equity",
                    desc: "Balances growth with protection during volatility.",
                    link: "/defensive-equity",
                    accentColor: "#CB52C6",
                },
                {
                    title: "Smallcase Portfolios",
                    desc: "Curated stock & ETF themes to match your interests.",
                    link: "/smallcase",
                    accentColor: "#0096C7",
                },
                {
                    title: "IPOs",
                    desc: "Be part of new market entrants early.",
                    link: "/ipos",
                    accentColor: "#0096C7",
                },
            ],
        },
        {
            __component: "sections.preparedSolutions",
            id:21,
            heading: "Stay Ready For Life’s Surprises",
            description:
                "Life doesn’t always go as planned. These solutions keep you prepared for emergencies and help you make the most of tax-saving opportunities.",
            cards: [
                {
                    title: "Emergency Fund",
                    desc: "Keep a readily accessible reserve for unexpected expenses, so you’re prepared for any situation.",
                    image: emergencyFund,
                    link: "/emergency-fund",
                },
                {
                    title: "Tax Saving Investment",
                    desc: "Reduce your tax liability while growing your wealth through approved investment avenues.",
                    image: emergencyFund,
                    link: "/tax-saving",
                },
            ],
        },
        {
            __component: "sections.balancedGrowth",
            id: 22,
            heading: "When Every Rupee Counts, Make It Grow",
            description:
                "Not all goals are far away — some require results in the short and medium term. These plans help you balance growth with liquidity and safety.",
            cards: [
                {
                    icon: "growth",
                    title: "Short Income Portfolio",
                    desc: "Generate steady short-term returns with lower-risk investments that protect your capital.",
                },
                {
                    icon: "growth",
                    title: "Cash Management",
                    desc: "Put idle funds to work with strategies that optimise liquidity without sacrificing safety.",
                },
                {
                    icon: "growth",
                    title: "Save Wise",
                    desc: "Grow your savings strategically with the right balance of risk and reward.",
                },
            ],
        },
        {
            __component: "sections.securityClosing",
            id: 23,

            heading: "Your Security Is Non-Negotiable",

            description:
                "We protect your financial data with the highest security standards — including bank-level encryption and multi-layer authentication.",

            points: [
                {
                    title: "100% Safe",
                    text: "Your privacy and data are always protected.",
                },
                {
                    title: "Bank security",
                    text: "Encryption and protocols used by safe banks.",
                },
            ],
        },
        {
            __component: "sections.investmentCalculator",
            id: 24,

            heading: "Investment Details",

            summaryHeading: "Investment Summary",

            summaryCards: [
                {
                    label: "Total Investment",
                    value: "₹600,000",
                    highlight: false,
                },
                {
                    label: "Expected Returns",
                    value: "₹9,61,695",
                    highlight: true,
                },
                {
                    label: "Total Value",
                    value: "₹15,161,695",
                    highlight: true,
                },
            ],

            inputs: {
                monthlyInvestment: 5000,
                annualReturn: 12,
                years: 10,
            },

            chart: [
                { label: "5L", base: 2, gain: 0.1 },
                { label: "4L", base: 2.3, gain: 0.3 },
                { label: "3L", base: 2.7, gain: 0.5 },
                { label: "2L", base: 3.1, gain: 0.8 },
                { label: "1L", base: 3.6, gain: 1.1 },
            ],
        },
        {
            __component: "sections.lumpsumCalculator",
            id: 25,

            heading: "Investment Details",

            tabs: ["LumpSum Investment", "Target Amount"],

            inputs: {
                investmentAmount: 5000,
                years: 10,
                expectedReturn: 12
            },

            chart: [
                { label: "1Y", base: 1.0, gain: 0.2 },
                { label: "2Y", base: 1.1, gain: 0.4 },
                { label: "3Y", base: 1.2, gain: 0.5 },
                { label: "4Y", base: 1.3, gain: 0.7 },
                { label: "5Y", base: 1.4, gain: 0.9 },
                { label: "6Y", base: 1.5, gain: 1.1 },
                { label: "7Y", base: 1.6, gain: 1.3 },
                { label: "8Y", base: 1.7, gain: 1.5 },
                { label: "9Y", base: 1.8, gain: 1.8 },
                { label: "10Y", base: 2.0, gain: 2.0 },
            ],

            summaryHeading: "Investment Summary",

            summaryCards: [
                { label: "Total Invested", value: "₹1.09 Crs", highlight: false },
                { label: "Gains", value: "₹2.29 Crs", highlight: true },
                { label: "Future value", value: "₹3.37 Crs", highlight: true },
            ]
        },
        {
            __component: "sections.fdCalculator",
            id: 26,

            heading: "Calculate FD Returns",

            tabs: ["LumpSum Investment", "Target Amount"],

            fields: {
                amountLabel: "Investment amount",
                durationLabel: "Investment Duration",
                rateLabel: "Interest Rate",
                compoundingLabel: "Compounding Period",
                compoundingOptions: ["Monthly", "Quarterly", "Half Yearly", "Yearly"]
            },

            resultText: "After {years} years, you will have",
            interestText: "that’s ₹{interest} earned as interest",

            note: "Note: All projections are based on historical averages.",
        },
        {
            __component: "sections.rdCalculator",
            id: 27,

            heading: "Recurring Deposit Calculator",

            inputs: {
                amountLabel: "Monthly Deposit Amount",
                tenureLabel: "RD Terms (in months)",
                rateLabel: "Interest Rate",

                defaults: {
                    amount: 5000,
                    months: 78,
                    rate: 4.6
                },

                ranges: {
                    months: {
                        min: 6,
                        max: 120,
                        step: 1,
                        suffix: "months"
                    },
                    rate: {
                        min: 1,
                        max: 12,
                        step: 0.1,
                        suffix: "%"
                    }
                }
            },

            summary: {
                invested: "₹ 7,80,000",
                gain: "₹ 1,30,074",
                maturity: "₹ 9,10,074"
            },

            chart: [
                { year: 0, invested: 0.2, maturity: 0.6 },
                { year: 1, invested: 0.5, maturity: 0.9 },
                { year: 2, invested: 0.9, maturity: 1.3 },
                { year: 3, invested: 1.2, maturity: 1.6 },
                { year: 4, invested: 1.5, maturity: 1.9 },
                { year: 5, invested: 1.9, maturity: 2.4 },
                { year: 6, invested: 2.3, maturity: 2.8 },
                { year: 7, invested: 2.7, maturity: 3.3 },
                { year: 8, invested: 3.1, maturity: 3.8 }
            ],

            disclaimer:
                "Interest rates displayed here are used for calculation purposes only. Interest rates are subject to change from time to time. Refer to the scheme details for the exact interest rate. Tax Deducted at Source (TDS) will be applicable on the interest earned as per the prevailing rate for your RD. Scripbox doesn't guarantee any returns. The above values are just an estimation of potential returns."
        },
        {
            __component: "sections.taxSavingCalculator",
            id: 28,

            heading: "<Calculate >",

            sliders: [
                {
                    key: "income",
                    label: "Your Current Annual Income",
                    min: 100000,
                    max: 5000000,
                    step: 10000,
                    suffix: "₹"
                },
                {
                    key: "investment80c",
                    label:
                        "Your Current Investment in 80C ( Includes investments in PF/ Mutual funds / FD / PPF /Insurance )",
                    min: 0,
                    max: 150000,
                    step: 5000,
                    suffix: "₹"
                }
            ],

            result: {
                incomeLable: "₹ 5,00,00,000",
                taxableIncomeLabel: "Your Taxable Income",
                message:
                    "You could have saved ₹73500. You lost ₹42000 by not investing in Section 80C. Invest in Tax Saving Funds. You also lost an option of making additional ₹31500 by not investing in Tax Saving Funds. In 2024, our customers made 22.5% returns on average by investing in tax-saving mutual funds on the ClearTax Invest platform."
            }
        },
        {
            __component: "sections.ppfRetirementCalculator",
            id: 29,

            heading: "Calculate your PPF returns",

            tabs: ["Monthly Investment", "Yearly Investment"],

            inputs: [
                {
                    type: "number",
                    key: "investment",
                    label: "Investment Amount",
                    prefix: "₹"
                },
                {
                    type: "range",
                    key: "age",
                    label: "Age",
                    min: 18,
                    max: 65,
                    suffix: ""
                },
                {
                    type: "range",
                    key: "expectedReturn",
                    label: "Expected return on investment",
                    min: 1,
                    max: 25,
                    suffix: "%"
                },
                {
                    type: "range",
                    key: "annuityPurchase",
                    label: "Percentage of Annuity purchase",
                    min: 0,
                    max: 100,
                    suffix: "%"
                },
                {
                    type: "range",
                    key: "annuityReturn",
                    label: "Expected Return on Annuity",
                    min: 1,
                    max: 20,
                    suffix: "%"
                },
                {
                    type: "range",
                    key: "annuityPeriod",
                    label: "Period of Annuity",
                    min: 5,
                    max: 30,
                    suffix: "years"
                }
            ],

            contributionTitle: "For 31 Years of Contribution",

            contributionStats: [
                { label: "STP Per Month", value: "₹ 37,20,000" },
                { label: "Interest Earned", value: "₹ 1,65,80,998" },
                { label: "Pension Wealth", value: "₹ 2,03,00,998" },
                { label: "Annuity Reinvested", value: "₹ 81,20,399" }
            ],

            retirementTitle: "After Retirement",

            retirementStats: [
                { label: "Lumpsum Amount Withdrawn", value: "₹ 1,21,80,599" },
                { label: "Pension per month", value: "₹ 37,345" }
            ]
        },
        {
            __component: "sections.fdstpCalculator",
            id: 30,

            heading: "Calculate FD Returns",

            inputs: {
                amountLabel: "Investment amount",
                tenureLabel: "Tenure (in months)",
                liquidReturnLabel: "Liquid Return",
                equityReturnLabel: "Equity Return",
            },

            summaryLeft: [
                { label: "STP Per Month", value: "₹ 83,333" },
                { label: "Returns From Liquid Fund", value: "20%" },
                { label: "Returns From Equity Fund", value: "20%" },
            ],

            summaryRight: [
                { label: "Total Investment", value: "₹ 5,00,000" },
                { label: "Future Value", value: "₹ 5,22,652" },
            ],

            table: {
                headers: [
                    "Months",
                    "Open Balance",
                    "Return on Liquid Funds",
                    "Return on Equity Funds",
                    "Future Value"
                ],
                rows: [
                    { month: 1, balance: "5,00,000", liquid: "2,083", equity: "764", future: "5,02,847" },
                    { month: 2, balance: "5,00,000", liquid: "2,083", equity: "764", future: "5,02,847" },
                    { month: 3, balance: "5,00,000", liquid: "2,083", equity: "764", future: "5,02,847" },
                    { month: 4, balance: "5,00,000", liquid: "2,083", equity: "764", future: "5,02,847" },
                    { month: 5, balance: "5,00,000", liquid: "2,083", equity: "764", future: "5,02,847" },
                    { month: 6, balance: "5,00,000", liquid: "2,083", equity: "764", future: "5,02,847" },
                ]
            }
        },
        {
            __component: "sections.ppfQuickCalculator",
            id: 31,

            heading: "Calculate your PPF returns",

            fields: {
                investmentLabel: "Yearly Investment",
                interestLabel: "Current Interest Rate",
                durationLabel: "Duration of investment",
            },

            defaults: {
                investment: 58800,
                interest: 7.1,
                years: 20,
            },

            stats: [
                { label: "STP Per Month", value: "₹30,00,000" },
                { label: "Wealth Gained", value: "₹36,58,288" },
                { label: "Duration", value: "20 years" },
            ],

            maturity: {
                value: "₹66,58,288",
                label: "Maturity Amount"
            }
        },





       




    ],
}
