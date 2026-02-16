import CommonBtn from "../common/CommonBtn"
import { DuotoneIcon, LockIcon, LockIcon2 } from "../common/Icons"

const AnalystTake = ({ data }) => {
    return (
        <div>
            <h3 className="text-xl xl:text-2xl text-black font-normal leading-7">{data.heading}</h3>
            <p className="ff_assistant text-lg xl:text-xl font-normal mt-2">{data.para}</p>
            <div className="grid md:grid-cols-3 gap-4 xl:gap-8 mt-4 xl:mt-8 relative">
                {data.cards.map((card, i) => (
                    <div key={i} className="relative border border-[#C29B72] rounded p-6 bg-white/60 backdrop-blur flex flex-col justify-between">
                        
                        <div>
                            <span><DuotoneIcon /></span>
                            <h3 className=" text-xl xl:text-2xl font-semibold my-2 xl:my-4">{card.title}</h3>
                        </div>
                        <p className="ff_assistant text-lg xl:text-xl font-normal mt-2">{card.desc}</p>
                    </div>
                ))}
                <div className="absolute inset-0 flex flex-col gap-6 items-center justify-center backdrop-blur-[5px]">
                    <LockIcon2 className=" text-[#097EEB]" />
                    <CommonBtn label='Unlock Now' to="/" className="rounded py-3" />
                </div>
            </div>
        </div>
    )
}

export default AnalystTake
