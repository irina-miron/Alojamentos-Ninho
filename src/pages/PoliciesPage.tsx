import { useState } from "react";
import { useTranslation, Trans } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-background.jpg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const bold = <strong />;

const tabs = [
  { value: "privacy", labelKey: "policies.tabPrivacy" },
  { value: "terms", labelKey: "policies.tabTerms" },
  { value: "house", labelKey: "policies.tabHouseRules" },
  { value: "cancellation", labelKey: "policies.tabCancellation" },
];

const PoliciesPage = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState("privacy");

  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20 min-h-[80vh]">
        <img src={heroImg} alt="" className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay fixed inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <Tabs value={active} onValueChange={setActive}>
              {/* Mobile: dropdown */}
              <div className="md:hidden mb-6">
                <Select value={active} onValueChange={setActive}>
                  <SelectTrigger className="w-full text-lg font-semibold bg-yellow3/95 pl-6 py-6">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tabs.map(tab => (
                      <SelectItem key={tab.value} value={tab.value}>{t(tab.labelKey)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Desktop: tab bar */}
              <TabsList className="hidden md:grid grid-cols-4 mb-6 h-auto w-full">
                {tabs.map(tab => (
                  <TabsTrigger key={tab.value} value={tab.value} className="text-lg font-semibold py-2">{t(tab.labelKey)}</TabsTrigger>
                ))}
              </TabsList>

              {/* Privacy Policy */}
              <TabsContent value="privacy">
                <div className="bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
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
                        <p><Trans i18nKey="privacy.p2" components={{ bold }} /></p>
                        <p className="whitespace-pre-line"><Trans i18nKey="privacy.p3" components={{ bold }} /></p>
                        <p><Trans i18nKey="privacy.p4" components={{ bold }} /></p>
                        <p className="whitespace-pre-line"><Trans i18nKey="privacy.p5" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t2">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t2")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p6" components={{ bold }} /></p>
                        <p className="whitespace-pre-line"><Trans i18nKey="privacy.p7" components={{ bold }} /></p>
                        <p><Trans i18nKey="privacy.p8" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t3">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t3")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p9" components={{ bold }} /></p>
                        <p><Trans i18nKey="privacy.p10" components={{ bold }} /></p>
                        <p><Trans i18nKey="privacy.p10b" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t4">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t4")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p11" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t5">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t5")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p12" components={{ bold }} /></p>
                        <p className="whitespace-pre-line"><Trans i18nKey="privacy.p13" components={{ bold }} /></p>
                        <p><Trans i18nKey="privacy.p14" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t6">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t6")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p15" components={{ bold }} /></p>
                        <p className="whitespace-pre-line"><Trans i18nKey="privacy.p16" components={{ bold }} /></p>
                        <p><Trans i18nKey="privacy.p17" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t7">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t7")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p18" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t8">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t8")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p19" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="t9">
                      <AccordionTrigger className="text-green1 font-semibold text-lg">{t("privacy.t9")}</AccordionTrigger>
                      <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                        <p><Trans i18nKey="privacy.p20" components={{ bold }} /></p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </TabsContent>

              {/* Terms & Conditions */}
              <TabsContent value="terms">
                <div className="bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
                  <p className="text-almostblack/80 leading-relaxed mb-6">{t("terms.intro")}</p>
                  <Accordion type="multiple" className="space-y-2">
                    {[1,2,3,4,5,6].map(n => (
                      <AccordionItem key={n} value={`t${n}`}>
                        <AccordionTrigger className="text-green1 font-semibold text-lg">{t(`terms.t${n}`)}</AccordionTrigger>
                        <AccordionContent className="space-y-3 text-almostblack/80 text-base leading-relaxed">
                          {[1,2].map(p => {
                            const key = `terms.p${(n - 1) * 2 + p}`;
                            const val = t(key, { defaultValue: "" });
                            return val ? <p key={p}><Trans i18nKey={key} components={{ bold }} /></p> : null;
                          })}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </TabsContent>

              {/* House Rules */}
              <TabsContent value="house">
                <div className="bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
                  <p className="text-almostblack/80 leading-relaxed mb-6">{t("house.intro")}</p>
                  <Accordion type="multiple" className="space-y-2">
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <AccordionItem key={n} value={`h${n}`}>
                        <AccordionTrigger className="text-green1 font-semibold text-lg">{t(`house.t${n}`)}</AccordionTrigger>
                        <AccordionContent className="text-almostblack/80 text-base leading-relaxed">
                          <Trans i18nKey={`house.p${n}`} components={{ bold }} />
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </TabsContent>

              {/* Cancellation Policy */}
              <TabsContent value="cancellation">
                <div className="bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
                  <p className="text-almostblack/80 leading-relaxed mb-6">{t("cancel.intro")}</p>
                  <Accordion type="multiple" className="space-y-2">
                    {[1,2,3,4,5,6].map(n => (
                      <AccordionItem key={n} value={`c${n}`}>
                        <AccordionTrigger className="text-green1 font-semibold text-lg">{t(`cancel.t${n}`)}</AccordionTrigger>
                        <AccordionContent className="text-almostblack/80 text-base leading-relaxed">
                          <Trans i18nKey={`cancel.p${n}`} components={{ bold }} />
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </TabsContent>

            </Tabs>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PoliciesPage;
