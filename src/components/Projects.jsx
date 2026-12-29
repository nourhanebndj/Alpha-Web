import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Head from "./Head";
import { PROJECTS } from "../data/content";

const COUNT = PROJECTS.length;
const PLACES = ["center", "end", "start"];

function Glyph({ d, filled }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" {...(filled ? { fill: "currentColor" } : { fill: "none", stroke: "currentColor", strokeWidth: 2 })}>
      <path d={d} />
    </svg>
  );
}

// Carrousel : le projet choisi au centre, les deux autres en retrait de chaque côté.
export default function Projects() {
  const { t, i18n } = useTranslation();
  const projects = t("projects.list", { returnObjects: true });
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const held = useRef(false);
  const touchX = useRef(0);

  const goTo = (i) => setSlide((i + COUNT) % COUNT);

  // Avance seul, sauf en pause ou quand le visiteur est sur le carrousel
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => !held.current && setSlide((s) => (s + 1) % COUNT), 4500);
    return () => clearInterval(timer);
  }, [paused, slide]);

  const hold = () => (held.current = true);
  const release = () => (held.current = false);
  const onTouchStart = (e) => {
    hold();
    touchX.current = e.changedTouches[0].clientX;
  };
  const onTouchEnd = (e) => {
    release();
    const distance = (e.changedTouches[0].clientX - touchX.current) * (i18n.dir() === "rtl" ? -1 : 1);
    if (Math.abs(distance) > 40) goTo(slide + (distance < 0 ? 1 : -1));
  };

  return (
    <section id="realisations" className="tint">
      <div className="wrap">
        <Head title={t("projects.title")} text={t("projects.text")} />
        <div role="region" aria-label={t("projects.title")} onMouseEnter={hold} onMouseLeave={release} onFocus={hold} onBlur={release} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="slides">
            {projects.map((p, i) => {
              const place = PLACES[(i - slide + COUNT) % COUNT];
              return (
                <div key={p.title} className={`slide ${place}`} aria-hidden={place !== "center"}>
                  <img src={`/images/hero/${PROJECTS[i].id}-ordinateur.webp`} alt={p.alt} width="1360" height="850" loading="lazy" />
                  <img className="slide-phone" src={`/images/hero/${PROJECTS[i].id}-telephone.webp`} alt={t("projects.onPhone", { name: p.title })} width="440" height="988" loading="lazy" />
                  {place !== "center" && <button type="button" tabIndex={-1} aria-label={t("projects.show", { name: p.title })} onClick={() => goTo(i)} />}
                </div>
              );
            })}
          </div>

          <div className="controls">
            <button type="button" className="round turn" aria-label={t("projects.prev")} onClick={() => goTo(slide - 1)}>
              <Glyph d="M15 5l-7 7 7 7" />
            </button>
            {projects.map((p, i) => (
              <button type="button" key={p.title} className="dot" aria-label={t("projects.show", { name: p.title })} aria-pressed={i === slide} onClick={() => goTo(i)} />
            ))}
            <button type="button" className="round turn" aria-label={t("projects.next")} onClick={() => goTo(slide + 1)}>
              <Glyph d="M9 5l7 7-7 7" />
            </button>
            <button type="button" className="round quiet" aria-label={t(paused ? "projects.play" : "projects.pause")} onClick={() => setPaused((p) => !p)}>
              <Glyph filled d={paused ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
            </button>
          </div>

          <div className="captions">
            {projects.map((p, i) => (
              <div key={p.title} className={i === slide ? "on" : ""}>
                <h3>
                  <bdi>{p.title}</bdi>
                </h3>
                <p className="kind">{p.kind}</p>
                <p>{p.text}</p>
                <a className="btn line" href={PROJECTS[i].url} target="_blank" rel="noopener noreferrer" aria-label={t("projects.visitName", { name: p.title })}>
                  {t("projects.visit")}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
