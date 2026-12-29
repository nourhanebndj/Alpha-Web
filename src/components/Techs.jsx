import { useTranslation } from "react-i18next";
import { TECHS } from "../data/content";

export default function Techs() {
  const { t } = useTranslation();
  return (
    <section className="tint techs">
      <div className="wrap">
        <h2>{t("agency.techs")}</h2>
        <ul>
          {TECHS.map(({ name, icon: Logo }) => (
            <li key={name}>
              <Logo aria-hidden="true" /> <bdi>{name}</bdi>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
