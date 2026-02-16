import DOMPurify from "dompurify"
import { ExploreProductIcon, GoArrowIcon, ResourcesIcon } from "../common/Icons"
import BlogFaqs from "./BlogFaqs"
import Faqs from "../common/Faqs"
import NewsLetter from "../common/NewsLetter"
import { blogFaqData, BlogNewsletterData } from "../common/Helper"
import Resources from "../common/Resources"
import Recommended from "../common/Recommended"
import Breadcrumb from "../common/Breadcrumb"

const BlogContent = ({
    sideMenu = [],
    intro = [],
    featureImage,
    article = {},
    resources = [],
    recommended = [],
}) => {

    /* ================= INTRO RENDERER ================= */
    const renderIntro = () => {
        return intro.map((block, i) => {
            if (block.type === "heading") {
                return (
                    <h2
                        key={i}
                        className="ff_assistant text-2xl md:text-3xl xl:text-[32px] font-normal text-black mb-2 xl:mb-4"
                    >
                        {block.text}
                    </h2>
                )
            }

            if (block.type === "paragraph") {
                return (
                    <p
                        key={i}
                        className="ff_assistant text-2xl font-light leading-7.5 xl:leading-relaxed text-black mb-4"
                    >
                        {block.text}
                    </p>
                )
            }

            return null
        })
    }

    /* ================= STRAPI RICH TEXT RENDERER ================= */
    const renderCMSRichText = (html) => {
        if (!html) return null

        return (
            <div
                className="blog-rte flex flex-col gap-3 lg:gap-8 xl:gap-12 ff_assistant font-normal text-[#4D4D4D] text-base lg:text-lg leading-[140%]"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
            />
        )
    }

    /* ================= ARTICLE CONTENT HANDLER ================= */
    const renderArticleContent = () => {

        // Case 1: Strapi Rich Text HTML
        if (article?.content) {
            return renderCMSRichText(article.content)
        }

        // Case 2: Structured Paragraphs
        if (article?.paragraphs) {
            return article.paragraphs.map((para, i) => (
                <div key={i} className=''>
                    {para.parts.map((part, idx) =>
                        part.bold ? (
                            <strong key={idx} className="font-semibold text-xl">
                                {part.text}
                            </strong>
                        ) : (
                            <span key={idx} >{part.text}</span>
                        )
                    )}
                </div>
            ))
        }

        return null
    }

    return (
        <section className="bg-[#FAF7F2] py-12">
            <div className="custom_container px-5 mx-auto">

                {/* Breadcrumb */}
                <div className="mb-4 xl:mb-8">
                    <Breadcrumb path="Explore Products" />
                </div>

                <div className="flex flex-wrap">

                    {/* ================= LEFT MENU ================= */}
                    <div className="w-full xl:w-[18%] space-y-4 xl:space-y-8.5 hidden xl:flex flex-col">
                        {sideMenu.map((item, i) => (
                            <div
                                key={i}
                                className={`border-l-4 pl-4 ${item.active ? "border-[#85613F]" : "border-transparent"}`}
                            >
                                <h4 className={`font-normal text-xl xl:text-2xl ${item.active ? "text-[#85613F]" : "text-black"}`}>
                                    {item.title}
                                </h4>
                                <p className="text-base ff_assistant text-black">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* ================= MAIN ARTICLE ================= */}
                    <div className="w-full xl:w-[55%] xl:px-6">

                        {/* Intro */}
                        {renderIntro()}

                        {/* Feature Image */}
                        {featureImage && (
                            <div className="my-5 xl:my-8 w-full aspect-21/9 overflow-hidden rounded">
                                <img
                                    src={featureImage}
                                    alt="blog feature"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        {/* Article Heading */}
                        <h2 className="text-2xl font-normal text_gradient mb-8">
                            {article?.heading}
                        </h2>

                        {/* Article Content */}
                        {renderArticleContent()}

                        {/* FAQ inside article flow */}
                       
                        <div className="mt-6 flex flex-col gap-6">
                            <NewsLetter pdfBanner={BlogNewsletterData} boxStyling='bg-linear-to-r from-[#8B6B47] to-[#A7865E]' />
                            <Faqs faqSection={blogFaqData}  />
                            </div>
                       

                    </div>

                    {/* ================= RIGHT SIDEBAR ================= */}
                    <div className="w-full xl:w-[25%] space-y-6 mt-6 xl:mt-0">

                        {/* Resources */}
                        <div className="hidden xl:flex">
                            <Resources resources={resources} />
                       </div>

                        {/* Recommended Reads */}
                        <Recommended recommended={recommended} />

                    </div>
                </div>
            </div>
        </section>
    )
}

export default BlogContent
