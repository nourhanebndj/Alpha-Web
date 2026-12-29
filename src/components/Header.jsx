import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CONTACT, NAV } from "../data/content";
import { LANGUAGES } from "../i18n";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href="#top" aria-label={t("header.home")}>
          <img src="/logo.png" alt="" width="60" height="48" />
          <span>Alpha Web</span>
        </a>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {t(open ? "header.close" : "header.menu")}
        </button>
        <div id="menu" className={open ? "menu open" : "menu"} onClick={(e) => e.target.closest("a, button") && setOpen(false)}>
          <nav aria-label={t("header.mainNav")}>
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {t(`nav.${n.key}`)}
              </a>
            ))}
          </nav>
          <a className="tel" href={CONTACT.tel}>
            <span dir="ltr">{CONTACT.phone}</span>
          </a>
          <div className="langs" role="group" aria-label={t("header.language")}>
            {LANGUAGES.map((l) => (
              <button type="button" key={l.code} lang={l.code} title={l.name} aria-label={l.name} aria-pressed={i18n.language === l.code} onClick={() => i18n.changeLanguage(l.code)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
