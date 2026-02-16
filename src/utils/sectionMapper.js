import ImgCarousel from "../components/homepage/ImgCarousel";
import HeroSection from "../components/homepage/HeroSection";
import SingleTestimonial from "../components/homepage/SingleTestimonial";
import InfoAction from "../components/homepage/InfoAction";
import IconLinear from "../components/homepage/IconLinear";
import Credibility from "../components/homepage/Credibility";
import CommonHero from "../components/common/CommonHero";
import BlogContent from "../components/blogpage/BlogContent";
import ProductLayout from "../components/productPage/ProductLayout";
import ProductListLayout from "../components/productListPage/ProductListLayout";
import FundHeaderSection from "../components/productDetailsPage/FundHeaderSection";
import FundHistorySection from "../components/productDetailsPage/FundHistorySection";
import FundDetailsGrid from "../components/productDetailsPage/FundDetailsGrid";
import AltInvestGridSection from "../components/AltInvestGridSection";
import QuickSnapshotSection from "../components/QuickSnapshotSection";
import MilestonesSection from "../components/MilestonesSection";
import PromiseTilesSection from "../components/PromiseTilesSection";
import TeamSection from "../components/TeamSection";
import ProcessStepsSection from "../components/ProcessStepsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import GrowthEquitySection from "../components/GrowthEquitySection";
import PreparedSolutionsSection from "../components/PreparedSolutionsSection";
import BalancedGrowthSection from "../components/BalancedGrowthSection";
import SecurityClosingSection from "../components/SecurityClosingSection";
import InvestmentCalculatorSection from "../components/InvestmentCalculatorSection";
import LumpsumCalculatorSection from "../components/LumpsumCalculatorSection";
import FDCalculatorSection from "../components/FDCalculatorSection";
import RDCalculatorSection from "../components/RDCalculatorSection";
import TaxSavingCalculatorSection from "../components/TaxSavingCalculatorSection";
import PPFRetirementCalculatorSection from "../components/PPFRetirementCalculatorSection";
import FDSTPCalculatorSection from "../components/FDSTPCalculatorSection";
import PPFQuickCalculatorSection from "../components/PPFQuickCalculatorSection";
import InfoActionFullSlider from "../components/InfoActionFullSlider";


export const sectionMapper = {
    "sections.hero": HeroSection,
    "sections.singleTestimonial": SingleTestimonial,
    "sections.imgCarousel": ImgCarousel,
    "sections.infoAction": InfoAction,
    "sections.iconLinear": IconLinear,
    "sections.experienceStats": Credibility,

    // BLOGPAGE

    "sections.blogHero": CommonHero,
    "sections.blogContent": BlogContent,

    //PRODUCT PAGE

    "sections.productHero": CommonHero,
    "sections.productLayout": ProductLayout,

    //PRODUCT LIST
    "sections.productListHero": CommonHero,
    "sections.productListLayout": ProductListLayout,

    //Product Details
    "sections.fundHeader": FundHeaderSection,
    "sections.fundHistory": FundHistorySection,
    "sections.fundDetailsGrid": FundDetailsGrid,

    // OTHER PAGE
    "sections.otherHero": CommonHero,
    "sections.altInvestGrid": AltInvestGridSection,
    "sections.otherTeam": InfoAction,
    "sections.quickSnapshot": QuickSnapshotSection,
    "sections.milestones": MilestonesSection,
    "sections.promiseTiles": PromiseTilesSection,
    "sections.teamShowcase": TeamSection,
    "sections.processSteps": ProcessStepsSection,
    "sections.howItWorks": HowItWorksSection,
    "sections.growthEquity": GrowthEquitySection,
    "sections.preparedSolutions": PreparedSolutionsSection,
    "sections.balancedGrowth": BalancedGrowthSection,
    "sections.securityClosing": SecurityClosingSection,
    "sections.investmentCalculator": InvestmentCalculatorSection,
    "sections.lumpsumCalculator": LumpsumCalculatorSection,
    "sections.fdCalculator": FDCalculatorSection,
    "sections.rdCalculator": RDCalculatorSection,
    "sections.taxSavingCalculator": TaxSavingCalculatorSection,
    "sections.ppfRetirementCalculator": PPFRetirementCalculatorSection,
    "sections.fdstpCalculator": FDSTPCalculatorSection,
    "sections.ppfQuickCalculator": PPFQuickCalculatorSection,
    "sections.InfoActionFullSlider": InfoActionFullSlider,

}
