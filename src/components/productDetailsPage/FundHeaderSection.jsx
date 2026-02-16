import Breadcrumb from "../common/Breadcrumb"
import {
    ExpenseIcon,
    LockIcon2,
    ProductPerformanceIcon,
} from "../common/Icons"

const iconMap = {
    performance: <ProductPerformanceIcon />,
    expense: <ExpenseIcon />,
}

const FundHeaderSection = ({
    fundLogo,
    fundName,
    nav,
    navChange,
    navDate,
    returnValue,
    returnLabel,
    highlights = [],
}) => {
    return (
        <section className="bg-white border-b border-[#E8E8E8]">
            <div className="custom_container px-5 mx-auto py-12 xl:pb-20">

                {/* Breadcrumb */}
                <Breadcrumb path="Explore Products / Mutual Funds / Kotak Infrastructure & Economic Reform Fund" />

                {/* ================= HEADER GRID ================= */}
                <div className="grid lg:grid-cols-[1fr_auto] gap-10 mt-6">

                    {/* LEFT SIDE */}
                    <div className="flex flex-col gap-5 lg:gap-8 xl:gap-18">

                        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                            {/* Logo + Title */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                                <img
                                    src={fundLogo}
                                    alt={fundName}
                                    className="w-16 h-16 rounded-lg border border-[#E5E5E5]"
                                />

                                <div>
                                    <h1 className="text-2xl md:text-3xl xl:text-[40px] font-semibold leading-tight">
                                        {fundName}
                                    </h1>

                                    {/* NAV + RETURNS ROW */}
                                    <div className="flex items-center mt-6 flex-wrap">

                                        {/* NAV */}
                                        <div className="w-1/2 pe-4 xl:pe-8 border-r border-[#333333]">
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl font-semibold">{nav}</span>
                                                <span className="text-sm font-medium text-[#1F7A3F]">
                                                    {navChange}
                                                </span>
                                            </div>
                                            <p className="text-xs text-[#666] mt-1">{navDate}</p>
                                        </div>



                                        {/* RETURNS */}
                                        <div className="w-1/2 ps-4 xl:ps-8 ">
                                            <p className="text-2xl font-semibold">{returnValue}</p>
                                            <p className="text-xs text-[#666] mt-1">{returnLabel}</p>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            {/* RIGHT LOCK BOX */}
                            <div className="w-32 h-28 border text-[#C29B72] rounded flex flex-col items-center justify-center relative">

                                <h2 className="text_gradient text-xl xl:text-2xl font-semibold">78/100</h2>
                                <p className="text_gradient text-sm">CW Ratings</p>

                                <div className="absolute left-0 top-0 w-full h-full flex justify-center rounded-xl items-center bg-white/20  backdrop-blur-xs">
                                    <LockIcon2 className="text-[#097EEB]!" />
                                </div>

                            </div>
                       </div>

                        {/* Highlights */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-6 gap-4 xl:gap-8 flex-wrap mt-2">
                            {highlights.map((h, i) => (
                                <div key={i} className="flex flex-col items-center gap-3 xl:gap-6 grid-5 relative p-3">
                                    <div className="w-10 xl:w-15 h-10 xl:h-15 rounded-full bg-[#F3F6F7] flex items-center justify-center">
                                        {iconMap[h.icon]}
                                    </div>
                                    <span className="text-sm text-[#212121]">{h.text}</span>
                                   
                                    {h.locked && (
                                        <div className="absolute left-0 top-0 w-full h-full flex justify-center rounded-xl items-center border  border-[#C29B72] bg-white/20  backdrop-blur-xs">
                                        <LockIcon2 className="text-[#0D0D0D]" />
                                    </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    
                </div>

              
            </div>
        </section>
    )
}

export default FundHeaderSection
