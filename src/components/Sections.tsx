import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, Check, CheckCircle2, ChevronDown, Globe2, HeartHandshake, HeartPulse, LifeBuoy, MessageCircle, ShieldCheck, ShieldPlus, ClipboardList, MessagesSquare, X } from 'lucide-react';
import { business, imagePath, serviceIds, whatsappLink } from '../content';
import type { ServiceId, SiteCopy } from '../content';

export function Hero({ t }: { t: SiteCopy }) {
  return (
    <>
      <section id="inicio" className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1><span className="desktop-copy">{t.hero.heading}</span><span className="mobile-copy">{t.hero.mobileHeading}</span><br/><em>{t.hero.accent}</em></h1>
            <p className="hero-intro"><span className="desktop-copy">{t.hero.intro}</span><span className="mobile-copy">{t.hero.mobileIntro}</span></p>
            <div className="hero-buttons">
              <a className="button button--primary" href="#contacto">{t.hero.primary}</a>
              <a className="button button--outline" href="#seguros">{t.hero.secondary}</a>
            </div>
            <p className="hero-caption"><BadgeCheck size={19} aria-hidden="true"/>{t.hero.caption}</p>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <img src={imagePath('sikiu-portrait.webp')} alt={`${business.name} — ${t.agent}`} width={1080} height={1077} fetchPriority="high" />
            </div>
            <div className="hero-identity">
              <div className="identity-icon"><ShieldCheck size={25} strokeWidth={1.7} aria-hidden="true"/></div>
              <div><strong>{business.name}</strong><span>{t.agent}</span></div>
              <span className="identity-location">{t.location}</span>
            </div>
          </div>
        </div>
      </section>
      <div className="trust">
        <div className="container trust-grid">
          {[HeartHandshake, MessageCircle, Globe2].map((Icon, i) => (
            <div className="trust-item" key={i}>
              <span className="trust-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true"/></span>
              <div><strong>{t.benefits[i].title}</strong><span>{t.benefits[i].text}</span></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const icons = { health: HeartPulse, life: HeartHandshake, accident: LifeBuoy, supplemental: ShieldPlus };
const serviceImages: Record<ServiceId, string> = {
  health: 'insurance-health.jpg',
  life: 'insurance-life.jpg',
  accident: 'insurance-accident-v2.jpg',
  supplemental: 'insurance-supplemental-v2.jpg',
};

export function Insurance({ t, onChoose }: { t: SiteCopy; onChoose: (id: ServiceId) => void }) {
  const [active, setActive] = useState<ServiceId | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selected = active ? t.services[active] : null;
  const ActiveIcon = active ? icons[active] : ShieldCheck;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) dialog.showModal();
  }, [active]);
  const close = () => dialogRef.current?.close();
  return (
    <section id="seguros" className="section insurance-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">{t.insurance.eyebrow}</p><h2><span className="desktop-copy">{t.insurance.title}</span><span className="mobile-copy">{t.insurance.mobileTitle}</span></h2></div>
          <p><span className="desktop-copy">{t.insurance.description}</span><span className="mobile-copy">{t.insurance.mobileDescription}</span></p>
        </div>
        <div className="insurance-grid">
          {serviceIds.map(id => {
            const item = t.services[id]; const Icon = icons[id];
            return (
              <article className={`insurance-card insurance-card--${id}`} key={id}>
                <div className="insurance-card-media">
                  <img src={imagePath(serviceImages[id])} alt={item.title} loading="lazy" />
                </div>
                <div className="insurance-card-body">
                  <div className="insurance-card-content">
                    <span className="service-icon"><Icon size={26} strokeWidth={1.65} aria-hidden="true"/></span>
                    <div>
                      <p className="service-detail">{item.detail}</p>
                      <h3>{item.title}</h3>
                      <p className="service-description">{item.description}</p>
                    </div>
                  </div>
                  <a className="service-link" href="#contacto" onClick={() => onChoose(id)} aria-label={`${t.insurance.action}: ${item.title}`}>{t.insurance.action}</a>
                  <button className="mobile-service-trigger" type="button" onClick={() => setActive(id)} aria-label={`${t.mobile.details}: ${item.title}`} aria-haspopup="dialog" aria-controls="coverage-sheet">{t.mobile.details}<span aria-hidden="true">+</span></button>
                </div>
              </article>
            );
          })}
        </div>
        <dialog id="coverage-sheet" ref={dialogRef} className="coverage-sheet" aria-labelledby="coverage-sheet-title" onClose={() => setActive(null)} onClick={event => { if (event.target === event.currentTarget) close(); }}>
          <div className="coverage-sheet-media">
            {active && <img src={imagePath(serviceImages[active])} alt={selected?.title ?? ''} />}
            <button type="button" className="sheet-close" aria-label={t.mobile.closeDetails} onClick={close}><X size={23} aria-hidden="true"/></button>
          </div>
          <div className="coverage-sheet-inner">
            <span className="service-icon"><ActiveIcon size={30} strokeWidth={1.7} aria-hidden="true"/></span>
            <p className="service-detail">{selected?.detail}</p>
            <h3 id="coverage-sheet-title">{selected?.title ?? t.insurance.title}</h3>
            <p className="sheet-description">{selected?.description}</p>
            <a href="#contacto" className="button button--primary" onClick={() => { if (active) onChoose(active); close(); }}>{t.insurance.action}</a>
          </div>
        </dialog>
        <a className="other-coverages" href={whatsappLink(t.directMessage)} target="_blank" rel="noopener noreferrer">{t.insurance.more}</a>
      </div>
    </section>
  );
}

export function About({ t }: { t: SiteCopy }) {
  const icons = [MessagesSquare, ClipboardList, CheckCircle2];
  return (
    <section id="asesoria" className="section about-section">
      <div className="container about-grid">
        <div className="about-panel">
          <div className="about-heading">
            <div className="about-photo"><img src={imagePath('sikiu-office.webp')} alt={t.about.portraitAlt} width={1074} height={1600} loading="lazy"/></div>
            <div><p className="eyebrow">{t.about.eyebrow}</p><h2>{t.about.title}</h2></div>
          </div>
          <div className="about-body">
            <p>{t.about.text}</p>
            <ul className="about-checks">
              {[t.about.point1,t.about.point2].map(text => <li key={text}><Check size={19} aria-hidden="true"/>{text}</li>)}
            </ul>
            <a href={imagePath('business-card.webp')} target="_blank" rel="noopener noreferrer" className="about-card-link">{t.about.card} </a>
          </div>
        </div>
        <div className="process-panel">
          <h2>{t.process.title}</h2>
          <ol className="process-list">
            {t.process.steps.map((step, i) => {
              const Icon = icons[i];
              return <li key={i}><span className="step-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true"/></span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>;
            })}
          </ol>
          <a href="#contacto" className="button button--primary">{t.process.button}</a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ t }: { t: SiteCopy }) {
  return (
    <section id="preguntas" className="section faq-section">
      <div className="container faq-grid">
        <div className="section-heading"><h2>{t.faq.title}</h2><p>{t.faq.description}</p></div>
        <div className="faq-list">
          {t.faq.entries.map((entry, i) => (
            <details name="insurance-faq" key={i}>
              <summary><span>{entry.q}</span><ChevronDown size={21} aria-hidden="true"/></summary>
              <p>{entry.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
