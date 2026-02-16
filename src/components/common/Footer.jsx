


import { Link } from "react-router-dom"
import CommonBtn from "./CommonBtn"
import Separator from "./Separator"
import logoIcon from '../../assets/images/svg/Logo-mark.svg'
import { DailIcon, EmailIcon, FbIcon, FindUsIcon, LinkedinIcon, LocationIcon, YouTubeIcon } from "./Icons"
import appStore from '../../assets/images/png/app-store.png'
import playStore from '../../assets/images/png/play-store.png'
import { footerData } from "./Helper"
const Footer = () => {
    const getFullYear = new Date().getFullYear()

    return (
        <footer className="bg-[#131415] text-[#919191]">
            <div className="2xl:max-w-444 mx-auto px-5 pt-10 space-y-4 leading-6 tracking-[0.2%] text-[#919191] text-base lg:text-lg">

                {/* SEO LINKS */}
                {footerData.seo.map((item, i) => (
                    <p key={i}>
                        <span>{item.title}</span> {item.text}
                    </p>
                ))}

                <Separator className="border-t border-[#E2BB5F4D] my-5 lg:my-10.5" />

                {/* MAIN FOOTER */}
                <div className="flex flex-wrap justify-between gap-7">

                    {/* BRAND COLUMN (STATIC — design ke hisaab se alag hai) */}
                    <div className="w-full sm:w-[50%] md:w-[35%] xl:w-[20%] space-y-4">
                        <Link to="/">
                            <img className="" src={logoIcon} alt="logo" />
                        </Link>

                        <p className="font-semibold leading-6 text-[#919191] text-base lg:text-lg mt-6 md:mt-12.5 flex gap-4 items-center ">
                            <span><DailIcon /></span>
                            <div className="flex gap-2 flex-wrap">
                                <Link to="tel:+91 72193 68995" className=" hover:text-white duration-300"> +91 72193 68995</Link> |
                                <Link to="tel:+44 7707771878" className=" hover:text-white duration-300"> +44 7707771878</Link>
                            </div>
                        </p>

                        <p className="font-semibold leading-6 tracking-[0.2%] text-[#919191] text-base lg:text-lg flex gap-4 hover:text-white duration-300">
                            <span><EmailIcon /></span>
                            <Link to="mailto:support@cambridgewealth.in">support@cambridgewealth.in</Link>
                        </p>

                        <p className="font-semibold leading-6 tracking-[0.2%] text-[#919191] text-base lg:text-lg flex gap-4 hover:text-white duration-300">
                            <span><LocationIcon /></span> Pune | Bangalore | Mumbai | London
                        </p>

                        <Link to="#" className="font-semibold leading-6 tracking-[0.2%] text-[#919191] text-base lg:text-lg flex gap-4 hover:text-white duration-300">
                            <span><FindUsIcon /></span> Find us on google
                        </Link>
                    </div>

                    {/* MENU + QUICKLINK MAP */}
                    {footerData.menus.map((menu, i) => (
                        <div key={i} className="w-full sm:w-[20%] md:w-[20%] xl:w-[15%]">
                            <h4 className="font-semibold text-[22px] mb-7.5">{menu.heading}</h4>
                            <ul className="space-y-4">
                                {menu.links.map((link, j) => (
                                    <li key={j}>
                                        <Link to="#" className="font-semibold leading-6 tracking-[0.2%] text-[#919191] text-base lg:text-lg hover:text-white duration-300">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* NEWSLETTER (Design specific) */}
                    <div className="w-full xl:w-[40%]">
                        <h4 className="font-semibold text-[22px] mb-4">
                            Subscribe to our newsletter for insight and updates!
                        </h4>

                        <div className="flex my-4 gap-3">
                            <input
                                type="email"
                                placeholder="Enter mail id"
                                className="w-full px-4 py-3.25 rounded bg-white outline-none font-semibold leading-6 tracking-[0.2%] text-[#38393B] text-base lg:text-lg"
                            />
                            <CommonBtn label="submit" type="submit" variant="transparent" className="text-[#919191] font-semibold border-white px-2.5! hover:text-white! rounded" />
                        </div>

                        <p className="font-semibold leading-6 tracking-[0.2%] text-[#828282] text-base lg:text-lg">
                            (Describe about types of newsletters)
                        </p>
                    </div>
                </div>

                <Separator className="border-t border-[#E2BB5F4D] my-5 lg:my-10.5" />

                {/* BOTTOM BAR */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4 font-semibold leading-6 tracking-[0.2%] mb-5 text-[#919191] text-base lg:text-lg">
                    <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-8">
                        <span>Download App</span>
                        <div className="flex  items-center gap-3">
                            <img src={appStore} alt="App Store" className="h-11" />
                            <img src={playStore} alt="Play Store" className="h-11" />
                        </div>
                    </div>

                    <div className="flex gap-4 lg:gap-8">
                        <div className="flex gap-4 lg:gap-8">
                            {footerData.social.map((item, i) => (
                                <Link
                                    key={i}
                                    to={item.url}
                                    className="group transition-all duration-300"
                                >
                                    <span
                                        className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group-hover:rotate-12  group-hover:scale-110 group-hover:shadow-[0_0_15px_#F2D24E] group-hover:bg-[linear-gradient(269.81deg,#C18A34,#F2D24E)] "
                                    >
                                        <span className="text-[#919191] group-hover:text-white transition-colors duration-300">
                                            {item.icon}
                                        </span>
                                    </span>
                                </Link>
                            ))}
                        </div>

                    </div>
                </div>

                <Separator className="border-t border-[#E2BB5F4D] my-5 lg:my-10.5" />

                {/* COPYRIGHT */}
                <div className="pb-5 lg:pb-10 flex flex-col md:flex-row items-center justify-between font-semibold leading-6 tracking-[0.2%] text-[#919191] text-xs sm:text-base lg:text-lg">
                    <span>{getFullYear} Cambridge Wealth.</span>
                    <div className="flex gap-4">
                        <Link to="#" className="hover:text-white duration-300">Privacy Policy</Link>|
                        <Link to="#" className="hover:text-white duration-300">Terms & Conditions</Link>|
                        <Link to="#" className="hover:text-white duration-300">Disclaimers</Link>
                    </div>
                </div>

            </div>
        </footer>
    )
}
export default Footer