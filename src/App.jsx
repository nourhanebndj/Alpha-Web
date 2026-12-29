import { useTranslation } from "react-i18next";
import { FaWhatsapp } from "react-icons/fa6";
import { CONTACT } from "./data/content";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Techs from "./components/Techs";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Trades from "./components/Trades";
import Commitments from "./components/Commitments";
import Method from "./components/Method";
import Care from "./components/Care";
import GoogleReviews from "./components/GoogleReviews";
import Quote from "./components/Quote";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  const { t } = useTranslation();
  return (
    <div id="top" className="page">
      <Header />
      <main>
        <Hero />
        <Techs />
        <Services />
        <Projects />
        <Trades />
        <Commitments />
        <Method />
        <Care />
        <GoogleReviews />
        <Quote />
        <Faq />
      </main>
      <Footer />
      <a className="wa-float" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={t("contact.whatsappAria")}>
        <FaWhatsapp aria-hidden="true" />
      </a>
    </div>
  );
}
