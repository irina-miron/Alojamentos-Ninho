import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-background.jpg";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20 min-h-[80vh]">
        <img src={heroImg} alt="" className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay fixed inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <h1 className="section-title text-primary-foreground text-center mb-8">Privacy Policy</h1>
          <div className="max-w-3xl mx-auto bg-card/95 backdrop-blur-sm rounded-lg p-8 space-y-6">
            <p className="text-foreground/80 leading-relaxed">
              This privacy policy will be updated soon.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
