import HeroPageAboutCompany from "../components/HeroPageComponents/HeroPageAboutCompany"
import HeroPageBlogNews from "../components/HeroPageComponents/HeroPageBlogNews"
import HeroPageCourseCategories from "../components/HeroPageComponents/HeroPageCourseCategory"
import HeroPagePopularCourses from "../components/HeroPageComponents/HeroPagePopularCourses"
import HeroPageSlider from "../components/HeroPageComponents/HeroPageSlider"
import HeroPageStatsSection from "../components/HeroPageComponents/HeroPageStatsSection"
import HeroPageWhyJoinUs from "../components/HeroPageComponents/HeroPageWhyJoinUs"
import HeroPageTestimonials from "../components/HeroPageComponents/HeroPageTestimonials"

function HeroPage() {
    return (
        <>
            <HeroPageSlider />
            <HeroPageCourseCategories />
            <HeroPageAboutCompany />
            <HeroPageStatsSection />
            <HeroPagePopularCourses />
            <HeroPageWhyJoinUs />
            <HeroPageBlogNews />
            <HeroPageTestimonials />
        </>
  )
}

export default HeroPage
