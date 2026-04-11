import { useTranslation, Trans } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-background.jpg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const bold = <strong />;

const PrivacyPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20 min-h-[80vh]">
        <img src={heroImg} alt="" className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay fixed inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <h1 className="section-title text-almostwhite text-center mb-8">{t("privacy.title")}</h1>
          <div className="max-w-4xl mx-auto bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
            <p className="text-almostblack/80 leading-relaxed mb-2">
              <Trans i18nKey="privacy.p1" components={{ bold }} />
            </p>
            <p className="text-almostblack/80 leading-relaxed mb-6">
              <Trans i18nKey="privacy.p1b" components={{ bold }} />
            </p>

            <Accordion type="multiple" className="space-y-2">

              <AccordionItem value="t1">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t1")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p2" components={{ bold }} /></p>
                  <p className="pl-8 whitespace-pre-line"><Trans i18nKey="privacy.p3" components={{ bold }} /></p>
                  <p className="pl-8"><Trans i18nKey="privacy.p4" components={{ bold }} /></p>
                  <p className="pl-8 whitespace-pre-line"><Trans i18nKey="privacy.p5" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t2">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t2")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p6" components={{ bold }} /></p>
                  <p className="pl-8 whitespace-pre-line"><Trans i18nKey="privacy.p7" components={{ bold }} /></p>
                  <p className="pl-8"><Trans i18nKey="privacy.p8" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t3">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t3")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p9" components={{ bold }} /></p>
                  <p className="pl-8"><Trans i18nKey="privacy.p10" components={{ bold }} /></p>
                  <p className="pl-8"><Trans i18nKey="privacy.p10b" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t4">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t4")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p11" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t5">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t5")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p12" components={{ bold }} /></p>
                  <p className="pl-8 whitespace-pre-line"><Trans i18nKey="privacy.p13" components={{ bold }} /></p>
                  <p className="pl-8"><Trans i18nKey="privacy.p14" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t6">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t6")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p15" components={{ bold }} /></p>
                  <p className="pl-8 whitespace-pre-line"><Trans i18nKey="privacy.p16" components={{ bold }} /></p>
                  <p className="pl-8"><Trans i18nKey="privacy.p17" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t7">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t7")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p18" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t8">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t8")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p19" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="t9">
                <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t9")}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                  <p className="pl-8"><Trans i18nKey="privacy.p20" components={{ bold }} /></p>
                </AccordionContent>
              </AccordionItem>

            </Accordion>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
