import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-background.jpg";
import { toast } from "sonner";

const ContactPage = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("contact.success"));
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="relative pt-20 min-h-[80vh]">
        <img src={heroImg} alt="" className="fixed inset-0 w-full h-full object-cover blur-sm scale-110" />
        <div className="hero-overlay fixed inset-0" />
        <div className="relative z-10 container mx-auto px-4 py-16">
          <h1 className="section-title text-almostwhite text-center mb-8">
            {t("contact.title")}
          </h1>
          <div className="max-w-2xl mx-auto bg-yellow3/95 backdrop-blur-sm rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-almostblack">{t("contact.name")}</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="bg-almostwhite"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-almostblack">{t("contact.email")}</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="bg-almostwhite"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-almostblack">{t("contact.message")}</label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-almostwhite"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-green1 hover:bg-green1/90 text-almostwhite"
              >
                {t("contact.send")}
              </Button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
