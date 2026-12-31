import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language, SiteCopy } from '../content';
import { whatsappLink } from '../content';
import { Brand } from './Brand';

export const navTargets = ['seguros', 'cotizacion', 'asesoria', 'preguntas', 'contacto'];

export function Header({ lang, setLang, t }: { lang: Language; setLang: (next: Language) => void; t: SiteCopy }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const handle = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    const wide = window.matchMedia('(min-width: 961px)');
    const close = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', handle);
    wide.addEventListener('change', close);
    return () => { document.removeEventListener('keydown', handle); wide.removeEventListener('change', close); };
  }, []);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
          {t.nav.map((label, i) => <a href={`#${navTargets[i]}`} key={navTargets[i]}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={t.language} role="group">
            <button type="button" lang="es" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
            <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <a className="button button--header" href={whatsappLink(t.directMessage)} target="_blank" rel="noopener noreferrer">
            {t.whatsapp} 
          </a>
          <button className="menu-toggle" type="button" onClick={() => setOpen(v => !v)} aria-label={open ? t.closeMenu : t.menu} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <nav hidden={!open} id="mobile-navigation" className="mobile-nav" aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}>
        {t.nav.map((label, i) => <a href={`#${navTargets[i]}`} key={navTargets[i]} onClick={() => setOpen(false)}>{label}</a>)}
        <a href={whatsappLink(t.directMessage)} target="_blank" rel="noopener noreferrer" className="button button--primary" onClick={() => setOpen(false)}>{t.whatsapp}</a>
      </nav>
    </header>
  );
}
