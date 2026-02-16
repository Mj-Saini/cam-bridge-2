import heroBgImg from '../assets/images/webp/hero-img.webp'
import ImgCarousel from '../assets/images/png/img-carousel.png'
import testimonialSingle from '../assets/images/png/single-testimonial-img.png'
import guidenceImg from '../assets/images/png/guidence-img.png'
import standTodayImg from '../assets/images/png/stand-today-img.png'
import teamImg from '../assets/images/png/team-right-img.png'

import infoImg1 from '../assets/images/png/info-img1.jpg'
import infoImg2 from '../assets/images/png/info-img2.png'
import infoImg3 from '../assets/images/png/info-img3.png'

export const secData = {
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
            showButton:true,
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
            showButton: true,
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
            showButton: true,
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

            showButton: false,
            buttonText: "Review My Portfolio ",
            buttonLink: "/contact",
            Image: {
                url: teamImg,
                alt: "carousel image"
            },
        },


    ],
}