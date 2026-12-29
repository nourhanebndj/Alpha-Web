import { useTranslation } from "react-i18next";
import { CONTACT, NAV, SOCIALS } from "../data/content";

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  const { t } = useTranslation();
  const whatsapp = `https://wa.me/${CONTACT.whatsapp}`;
  return (
    <footer id="contact">
      <div className="wrap talk">
        <h2>{t("contact.title")}</h2>
        <p>{t("contact.text")}</p>
        <a className="big-tel" href={CONTACT.tel}>
          <span dir="ltr">{CONTACT.phone}</span>
        </a>
        <a className="btn" href={whatsapp} {...EXTERNAL}>
          {t("contact.whatsappAria")}
        </a>
      </div>

      <div className="foot">
        <div className="wrap">
          <div>
            <img src="/logo.png" alt="Alpha Web" width="75" height="60" />
            <p>{t("footer.place")}</p>
          </div>
          <nav aria-label={t("footer.site")}>
            <h3>{t("footer.site")}</h3>
            {NAV.filter((n) => n.key !== "contact").map((n) => (
              <a key={n.href} href={n.href}>
                {t(`nav.${n.key}`)}
              </a>
            ))}
            <a href="#faq">{t("faq.title")}</a>
          </nav>
          <div>
            <h3>{t("footer.contact")}</h3>
            <a href={CONTACT.tel}>
              <span dir="ltr">{CONTACT.phone}</span>
            </a>
            <a href={whatsapp} {...EXTERNAL}>
              WhatsApp
            </a>
            <a href="#devis">{t("footer.quote")}</a>
          </div>
          <div>
            <h3>{t("footer.follow")}</h3>
            {SOCIALS.map(({ name, url }) => (
              <a key={name} href={url} {...EXTERNAL}>
                {name}
              </a>
            ))}
          </div>
          <small>© 2026 Alpha Web. {t("footer.rights")}</small>
        </div>
      </div>
    </footer>
  );
}
