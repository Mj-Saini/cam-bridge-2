import CommonBtn from "./CommonBtn"

const NewsLetter = ({ pdfBanner = [], boxStyling }) => {
    if (!pdfBanner.length) return null

    return (
        <>
            {pdfBanner.map((banner, i) => (
                banner.title && (
                    <div
                        key={i}
                        className={` p-4 xl:p-8 rounded flex flex-col md:flex-row justify-between items-center gap-4 lg:gap-6 ${boxStyling}`}
                    >
                        <h3 className="text-white text-2xl font-normal w-full lg:w-2/3 mb-4 xl:mb-0">
                            {banner.title}
                        </h3>

                        <input
                            type="email"
                            placeholder={banner.placeholder || "Enter email"}
                            className=" w-full lg:w-1/3 px-4 py-3.5 rounded bg-white outline-none font-semibold text-[#38393B] text-base lg:text-lg"
                        />
                        <CommonBtn
                            label={"submit"}
                            to='/'
                            
                            variant="transparent"
                            className="rounded-0 py-3.5 text-lg lg:text-xl bg-white text-black w-full justify-center leading-[100%] font-semibold  lg:hidden! flex!" />
                    </div>
                )
            ))}
        </>
    )
}

export default NewsLetter
