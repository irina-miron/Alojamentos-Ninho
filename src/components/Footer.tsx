import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import NinhoLogo from "@/components/NinhoLogo";
import NinhoText from "@/components/NinhoText";

const Footer = ({ extraBottomPadding = false }: { extraBottomPadding?: boolean }) => {
  const { t } = useTranslation();

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/search", label: t("nav.properties") },
    { to: "/about", label: t("nav.about") },
    { to: "/policies", label: t("nav.policies") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="bg-green1 py-10 relative z-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-start gap-8">
        <div className="flex items-center gap-2">
          <NinhoLogo className="h-12 w-auto" />
          <NinhoText className="h-6 w-auto" />
        </div>

        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-almostwhite/70 hover:text-almostwhite text-sm transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:ml-auto md:mr-8">
          <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener noreferrer">
            <img src="/images/livro-reclamacoes.png" alt="Livro de Reclamações" className="h-6 w-auto opacity-70 hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
      {extraBottomPadding && <div className="pb-20 md:pb-16" />}
    </footer>
  );
};

export default Footer;
