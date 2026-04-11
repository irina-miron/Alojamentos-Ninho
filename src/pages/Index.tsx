// HOME PAGE

import { Link } from "react-router-dom"; // Navigate between pages without full page reloads
import { useTranslation } from "react-i18next"; // Translation
import { ArrowRight, ChevronUp } from "lucide-react"; // Icons
import heroImg from "@/assets/hero-background.jpg";
// Reusable components used on this page
import SearchBar from "@/components/SearchBar"; // Date + guest search bar
import StatsBar from "@/components/StatsBar"; // Bar with stats
import TestimonialCarousel from "@/components/TestimonialCarousel"; // Reviews carousel
import Header from "@/components/Header"; // Header
import Footer from "@/components/Footer"; // Footer
import BackToTop from "@/components/BackToTop";

const Index = () => {
  const { t } = useTranslation(); // Returns translations

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" }); // Back to top

  return (
    <div className="min-h-screen"> {/* min-h-screen = page is at least as tall as the browser window */}
      <Header />
      {/* Flex container, centered horizontally and vertically */}
      <section className="relative min-h-screen flex items-center justify-center"> 
        {/* Background image */}
        <img
          src={heroImg}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark gradient overlay on top of the photo (defined in app.css as .hero-overlay) */}
        <div className="hero-overlay absolute inset-0" />

        {/* Content sits on top of the photo and overlay (z-10 = above the layers behind it) */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">

          {/* Main heading — font size increases on larger screens (text-4xl → 5xl → 6xl) */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-almostwhite mb-4 leading-tight">
            {t("hero.title")}
            <br />
            {/* The accented part of the title — shown in the accent colour */}
            <span className="text-yellow1">{t("hero.titleAccent")}</span>
          </h1>

          {/* Subtitle below the heading */}
          <p className="text-almostwhite/80 text-sm md:text-base mb-8 max-w-6xl mx-auto whitespace-pre-line">
            {t("hero.subtitle")}
          </p>

          {/* The search bar (date picker + guest selector + search button) */}
          <div className="max-w-2xl mx-auto">
            <SearchBar />
          </div>

          {/* "Explore all properties" link below the search bar */}
          <div className="flex justify-center">
          <Link
            to="/search"
            className="inline-flex items-center gap-1 text-yellow1 hover:text-yellow1/80 text-sm mt-6 transition-colors"
          >
            {t("hero.exploreAll")} <ArrowRight className="h-4 w-4" />
          </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-almostwhite">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h2 className="section-title mb-6">
            {t("about.sectionTitle")}
          </h2>
          <p className="text-green2 leading-relaxed">
            {t("about.description")}
          </p>
        </div>
      </section>

      <StatsBar />
      <TestimonialCarousel />
      <Footer />
      <BackToTop />
    </div>
  );
};

// Makes this component available for import in other files (used in App.tsx routing)
export default Index;
