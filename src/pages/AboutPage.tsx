import { useTranslation, Trans } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-background.jpg";

const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20 min-h-[80vh]">
        <img src={heroImg} alt="" className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay fixed inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <h1 className="section-title text-almostwhite text-center mb-8">{t("about.pageTitle")}</h1>
          <div className="max-w-4xl mx-auto bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph1" components={{ bold: <strong /> }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph2" components={{ bold: <strong /> }} />
            </p>
            <h3 className="text-green1 font-semibold text-xl mt-8 mb-8 text-center">{t("about.title1")}</h3>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph3" components={{ bold: <strong /> }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph4" components={{ bold: <strong /> }} />
            </p>
            <h3 className="text-green1 font-semibold text-xl mt-8 mb-8 text-center">{t("about.title2")}</h3>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph5" components={{ bold: <strong /> }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph6" components={{ bold: <strong /> }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph7" components={{ bold: <strong /> }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph8" components={{ bold: <strong /> }} />
            </p>
            <h3 className="text-green1 font-semibold text-xl mt-8 mb-8 text-center">{t("about.title3")}</h3>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph9" components={{ bold: <strong /> }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-4">
              <Trans i18nKey="about.paragraph10" components={{ bold: <strong /> }} />
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
