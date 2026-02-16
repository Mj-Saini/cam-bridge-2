
import AnalystTake from "./AnalystTake"
import DonutChartCard from "./DonutChartCard"
import FundAllocationChart from "./FundAllocationChart"
import PeerComparisonTable from "./PeerComparisonTable"
import RecommendedReads from "./RecommendedReads"
import RightPanal from "./RightPanal"
import SchemeDetailsCard from "./SchemeDetailsCard"


const FundDetailsGrid = (props) => {
    return (
        <section className="bg-[#FAF7F2] py-10">
            <div className="custom_container px-5 mx-auto grid xl:grid-cols-[1fr_430px] gap-6">

                <div className="space-y-6 xl:space-y-12">
                    <SchemeDetailsCard data={props.schemeDetails} />

                    <div className="flex flex-wrap">
                        <div className="w-full xl:w-3/5 xl:pe-4">
                            <FundAllocationChart data={props.allocationChart} />
                        </div>
                        <div className="w-full xl:w-2/5 xl:ps-4 mt-5 xl:mt-0">
                            <DonutChartCard title="Fund Market Cap weightage" data={props.marketCapChart} />
                        </div>
                    </div>

                    <PeerComparisonTable data={props.peerComparison} />
                    <AnalystTake data={props.analystTake} />
                    <RecommendedReads reads={props.recommendedReads} />
                </div>

                <RightPanal data={props.rightPanel} />
            </div>
        </section>
    )
}

export default FundDetailsGrid
