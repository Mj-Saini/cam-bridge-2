import GaugeMeter from "./GaugeMeter"

const RiskMeterCard = () => {
    return (
        <div className="bg-white gradient_border rounded p-3 xl:ps-0 ">

            <h3 className="text-base xl:text-2xl text_gradient font-semibold  ps-3 xl:ps-6 xl: pt-6">Risk Meter</h3>
            <div className="flex flex-wrap">
                <div className="w-full xl:w-1/2" >
                    <GaugeMeter value={25} label="" graphStyling="w-35!" progressBar='#13CE66' />
                </div>

                <div className="w-full xl:w-1/2">
              
                    <h4 className="text-xl xl:text-2xl font-normal text-black mt-2">Low Risk</h4>

                    <p className="ff_assistant font-normal text-sm md:text-base text-black mt-2 leading-relaxed max-w-xs">
                        &lt;1% world funds possibilities, creativity knows no bounds.
                        Embrace the journey of discovery and innovation!
                    </p>
                </div>
          </div>
        </div>
    )
}

export default RiskMeterCard
