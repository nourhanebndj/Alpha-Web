import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaWhatsapp } from "react-icons/fa6";
import { gsap, ScrollTrigger, reduced } from "../motion";
import Head from "./Head";
import Icon from "./Icon";
import { CONTACT, QUOTE } from "../data/content";

const EMPTY = { step: 0, type: null, needs: [], stage: null, deadline: null, name: "", details: "" };

// Conservé hors du composant : changer de langue recrée la page sans perdre les réponses.
let draft = EMPTY;

function Choice({ kind, name, checked, onChange, children, className = "" }) {
  return (
    <label className={`qo ${className}`}>
      <input type={kind} name={name} checked={checked} onChange={onChange} />
      {children}
    </label>
  );
}

export default function Quote() {
  const { t, i18n } = useTranslation();
  const [form, setForm] = useState(draft);
  const [copied, setCopied] = useState(false);
  const panel = useRef(null);
  const heading = useRef(null);
  const moved = useRef(false);

  const { step, type, needs, stage, deadline, name, details } = form;
  const steps = t("quote.steps", { returnObjects: true });
  const project = QUOTE.types.find((p) => p.id === type);

  const update = (changes) => {
    draft = { ...form, ...changes };
    setForm(draft);
    setCopied(false);
  };
  const go = (to) => {
    moved.current = true;
    update({ step: to });
  };
  // Les besoins proposés dépendent du projet : on repart de zéro si le projet change
  const chooseType = (id) => update(id === type ? {} : { type: id, needs: [] });
  const toggleNeed = (id) => update({ needs: needs.includes(id) ? needs.filter((n) => n !== id) : [...needs, id] });

  // À chaque étape : focus sur le titre, retour en haut du bloc, entrée animée
  useEffect(() => {
    ScrollTrigger.refresh();
    if (!moved.current) return;
    heading.current.focus({ preventScroll: true });
    if (panel.current.getBoundingClientRect().top < 80) panel.current.scrollIntoView({ block: "start" });
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from(".qstep > *", { y: 24, opacity: 0, stagger: 0.06, duration: 0.5, ease: "power3.out", clearProps: "all" });
    }, panel);
    return () => ctx.revert();
  }, [step]);

  const rows = type
    ? [
        [t("quote.project"), t(`quote.types.${type}.title`)],
        [t("quote.needs"), needs.length ? project.needs.filter((n) => needs.includes(n)).map((n) => t(`quote.needList.${n}`)).join(i18n.language === "ar" ? "، " : ", ") : t("quote.undecided")],
        [t("quote.stage"), stage ? t(`quote.stages.${stage}`) : t("quote.undecided")],
        [t("quote.deadline"), deadline ? t(`quote.deadlines.${deadline}`) : t("quote.undecided")],
      ]
    : [];

  const message = [
    t("quote.message"),
    "",
    ...rows.map(([label, value]) => `• ${label.replace(/\s*[?؟]$/, "")} : ${value}`),
    ...(details.trim() ? ["", `${t("quote.details")} : ${details.trim()}`] : []),
    ...(name.trim() ? ["", name.trim()] : []),
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Presse-papiers refusé : le bouton WhatsApp reste disponible.
    }
  };

  return (
    <section className="soft" id="devis">
      <div className="wrap">
        <Head title={t("quote.title")} text={t("quote.text")} />

        <div className="qbox rv" ref={panel}>
          <ol className="qsteps">
            {steps.map((label, i) => (
              <li key={label} className={i < step ? "done" : ""} aria-current={i === step ? "step" : undefined}>
                <span>{i < step ? "✓" : i + 1}</span>
                {label}
              </li>
            ))}
          </ol>

          <div className="qstep" key={step}>
            <h3 ref={heading} tabIndex={-1}>
              {t(`quote.headings.${step}`)}
            </h3>

            {step === 0 && (
              <div className="qtypes" role="radiogroup" aria-label={t("quote.project")}>
                {QUOTE.types.map((p) => (
                  <Choice key={p.id} kind="radio" name="q-type" className="qtype" checked={type === p.id} onChange={() => chooseType(p.id)}>
                    <Icon name={p.icon} />
                    <span>
                      <b>{t(`quote.types.${p.id}.title`)}</b>
                      <small>{t(`quote.types.${p.id}.text`)}</small>
                    </span>
                  </Choice>
                ))}
              </div>
            )}

            {step === 1 && (
              <>
                <fieldset>
                  <legend>
                    {t("quote.needs")} <small>{t("quote.multiple")}</small>
                  </legend>
                  <div className="qchips">
                    {project.needs.map((n) => (
                      <Choice key={n} kind="checkbox" name={`q-${n}`} checked={needs.includes(n)} onChange={() => toggleNeed(n)}>
                        <span>{t(`quote.needList.${n}`)}</span>
                      </Choice>
                    ))}
                  </div>
                </fieldset>
                {[
                  ["stage", stage, QUOTE.stages, "stages"],
                  ["deadline", deadline, QUOTE.deadlines, "deadlines"],
                ].map(([field, value, ids, texts]) => (
                  <fieldset key={field}>
                    <legend>{t(`quote.${field}`)}</legend>
                    <div className="qchips">
                      {ids.map((id) => (
                        <Choice key={id} kind="radio" name={`q-${field}`} checked={value === id} onChange={() => update({ [field]: id })}>
                          <span>{t(`quote.${texts}.${id}`)}</span>
                        </Choice>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </>
            )}

            {step === 2 && (
              <div className="qend">
                <dl>
                  {rows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="qfields">
                  <label>
                    {t("quote.name")}
                    <input type="text" dir="auto" autoComplete="name" maxLength={80} value={name} onChange={(e) => update({ name: e.target.value })} />
                  </label>
                  <label>
                    {t("quote.details")}
                    <textarea dir="auto" rows={4} maxLength={600} placeholder={t("quote.detailsHint")} value={details} onChange={(e) => update({ details: e.target.value })} />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="qnav">
            {step > 0 && (
              <button type="button" className="btn out" onClick={() => go(step - 1)}>
                {t("quote.back")}
              </button>
            )}
            {step < 2 ? (
              <button type="button" className="btn" disabled={!type} onClick={() => go(step + 1)}>
                {t("quote.next")}
              </button>
            ) : (
              <>
                <button type="button" className="btn out" onClick={copy}>
                  <span aria-live="polite">{t(copied ? "quote.copied" : "quote.copy")}</span>
                </button>
                <a className="btn qsend" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" /> {t("quote.send")}
                </a>
              </>
            )}
          </div>
          {step === 2 && <p className="qnote">{t("quote.note")}</p>}
        </div>
      </div>
    </section>
  );
}
