import { ClipboardList, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { whatsappLink } from '../content';
import type { SiteCopy } from '../content';

export function MobileDock({ t }: { t: SiteCopy }) {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const section = document.getElementById('contacto');
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setHide(entry.isIntersecting), { rootMargin: '0px 0px -50% 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return (
    <nav className={`mobile-dock ${hide ? 'mobile-dock--hidden' : ''}`} aria-label={t.mobile.quickContact}>
      <a href="#contacto" className="dock-consultation"><ClipboardList size={21} strokeWidth={1.8} aria-hidden="true"/>{t.mobile.consultation}</a>
      <a href={whatsappLink(t.directMessage)} target="_blank" rel="noopener noreferrer" className="dock-whatsapp"><MessageCircle size={22} strokeWidth={1.9} aria-hidden="true"/>{t.whatsapp}</a>
    </nav>
  );
}
