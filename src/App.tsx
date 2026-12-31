import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { business, copy, whatsappLink } from './content';
import type { Language, ServiceId } from './content';
import { Brand } from './components/Brand';
import { Header, navTargets } from './components/Header';
import { About, Faq, Hero, Insurance } from './components/Sections';
import { QuoteWizard } from './components/QuoteWizard';
import { Contact } from './components/Contact';
import { MobileDock } from './components/MobileDock';

function initialLanguage(): Language {
  try { return localStorage.getItem('sm-insurance-language') === 'en' ? 'en' : 'es'; }
  catch { return 'es'; }
}

export default function App() {
  const [lang, setLang] = useState<Language>(initialLanguage);
  const [selected, setSelected] = useState<{ id: ServiceId; revision: number } | null>(null);
  const t = copy[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    try { localStorage.setItem('sm-insurance-language', lang); } catch { /* optional storage */ }
  }, [lang, t]);

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>
      <Header lang={lang} setLang={setLang} t={t}/>
      <main id="main-content">
        <Hero t={t}/>
        <Insurance t={t} onChoose={id => setSelected(old => ({ id, revision: (old?.revision ?? 0) + 1 }))}/>
        <About t={t}/>
        <QuoteWizard t={t}/>
        <Faq t={t}/>
        <Contact t={t} chosen={selected?.id ?? null} selectionRevision={selected?.revision ?? 0}/>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand"><Brand small/><p>{t.footer.note}</p></div>
            <nav aria-label={lang === 'es' ? 'Navegación del pie de página' : 'Footer navigation'}>{t.nav.map((label, i) => <a key={navTargets[i]} href={`#${navTargets[i]}`}>{label}</a>)}</nav>
            <div className="footer-social"><a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram </a><a href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook </a></div>
          </div>
          <div className="footer-bottom"><p>{t.footer.coverage}</p><p>© {new Date().getFullYear()} SM Insurance. {t.footer.rights}</p></div>
        </div>
      </footer>
      <MobileDock t={t}/>
      <a className="floating-whatsapp" href={whatsappLink(t.directMessage)} target="_blank" rel="noopener noreferrer" aria-label={`${t.whatsapp} — ${business.name}`}><MessageCircle size={25} strokeWidth={2} aria-hidden="true"/><span>WhatsApp</span></a>
    </>
  );
}
