import Hero from "@/components/home/Hero";
import PopularCategories from "@/components/home/PopularCategories";
import FeaturedJobs from "@/components/home/FeaturedJobs";
import HowItWorks from "@/components/home/HowItWorks";
import LatestJobs from "@/components/home/LatestJobs";
import TopCompanies from "@/components/home/TopCompanies";
import StatsSection from "@/components/home/StatsSection";
import Testimonials from "@/components/home/Testimonials";
import BlogSection from "@/components/home/BlogSection";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Popular Categories */}
      <PopularCategories />

      {/* 3. Featured Jobs */}
      <FeaturedJobs />

      {/* 4. How It Works */}
      <HowItWorks />

      {/* 5. Latest Jobs */}
      <LatestJobs />

      {/* 6. Top Companies */}
      <TopCompanies />

      {/* 7. Statistics Section */}
      <StatsSection />

      {/* 8. Testimonials */}
      <Testimonials />

      {/* 9. Blog / Career Advice */}
      <BlogSection />

      {/* 10. Newsletter */}
      <Newsletter />
    </div>
  );
}