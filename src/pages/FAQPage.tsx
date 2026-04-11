import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-background.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_SECTIONS = [
  { cat: "cat1", qs: [1, 2] },
  { cat: "cat2", qs: [3, 4, 5] },
  { cat: "cat3", qs: [6, 7, 8, 9] },
  { cat: "cat4", qs: [10, 11, 12] },
  { cat: "cat5", qs: [13, 14, 15] },
  { cat: "cat6", qs: [16, 17] },
];

const FAQPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20 min-h-[80vh]">
        <img src={heroImg} alt="" className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay fixed inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <h1 className="section-title text-almostwhite text-center mb-8">
            {t("faq.title")}
          </h1>
          <div className="max-w-4xl mx-auto bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
            <Accordion type="multiple" className="w-full">
              {FAQ_SECTIONS.map(({ cat, qs }) => (
                <AccordionItem key={cat} value={cat}>
                  <AccordionTrigger className="text-green1 font-semibold text-lg text-left">
                    {t(`faq.${cat}`)}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-1">
                      {qs.map(n => (
                        <div key={n}>
                          <p className="font-medium text-almostblack text-sm mb-1">{t(`faq.q${n}`)}</p>
                          <p className="text-green2 text-sm whitespace-pre-line">{t(`faq.a${n}`)}</p>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FAQPage;
