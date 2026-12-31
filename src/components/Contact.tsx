import { Mail, MapPin, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { business, serviceIds, whatsappLink, leadMessage, validPhone } from '../content';
import type { ServiceId, SiteCopy } from '../content';

type Interest = ServiceId | 'other' | '';

export function Contact({ t, chosen, selectionRevision }: { t: SiteCopy; chosen: ServiceId | null; selectionRevision: number }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<Interest>('');
  const [message, setMessage] = useState('');
  const [preparedLink, setPreparedLink] = useState('');
  const [phoneError, setPhoneError] = useState(false);

  useEffect(() => { if (chosen) { setInterest(chosen); setPreparedLink(''); } }, [chosen, selectionRevision]);

  useEffect(() => { setPreparedLink(''); }, [t]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validPhone(phone)) {
      setPhoneError(true);
      document.getElementById('lead-phone')?.focus();
      return;
    }
    if (!name.trim() || !interest) return;
    const url = whatsappLink(leadMessage(t, name, phone, interest, message));
    setPreparedLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contacto" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2><span className="desktop-copy">{t.contact.title}</span><span className="mobile-copy">{t.contact.mobileTitle}</span></h2>
          <p><span className="desktop-copy">{t.contact.text}</span><span className="mobile-copy">{t.contact.mobileText}</span></p>
        </div>
        <div className="contact-form-panel">
          <h3><span className="desktop-copy">{t.contact.formTitle}</span><span className="mobile-copy">{t.contact.mobileFormTitle}</span></h3>
          <p><span className="desktop-copy">{t.contact.formText}</span><span className="mobile-copy">{t.contact.mobileFormText}</span></p>
          <form onSubmit={submit} onChange={() => setPreparedLink('')}>
            <div className="form-field">
              <label htmlFor="lead-name">{t.contact.name}</label>
              <input autoComplete="name" id="lead-name" name="name" type="text" required pattern={".*\\S.*"} maxLength={100} value={name} onChange={event => setName(event.target.value)} placeholder={t.contact.namePlaceholder}/>
            </div>
            <div className="form-field">
              <label htmlFor="lead-phone">{t.contact.phoneLabel}</label>
              <input autoComplete="tel" id="lead-phone" name="phone" type="tel" inputMode="tel" required maxLength={30} value={phone} onChange={event => { setPhone(event.target.value); setPhoneError(false); }} placeholder={t.contact.phonePlaceholder} aria-invalid={phoneError || undefined} aria-describedby={phoneError ? 'phone-error' : undefined}/>
              {phoneError && <span id="phone-error" role="alert" className="form-error">{t.contact.invalidPhone}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="lead-interest">{t.contact.interest}</label>
              <select id="lead-interest" name="interest" required value={interest} onChange={event => setInterest(event.target.value as Interest)}>
                <option value="" disabled>{t.contact.choose}</option>
                {serviceIds.map(id => <option value={id} key={id}>{t.services[id].title}</option>)}
                <option value="other">{t.contact.other}</option>
              </select>
            </div>
            <details className="optional-message">
              <summary>{t.mobile.optionalMessage}<span aria-hidden="true">+</span></summary>
              <div className="form-field">
                <label htmlFor="lead-message">{t.contact.message} <span>({t.contact.optional})</span></label>
                <textarea id="lead-message" name="message" rows={3} maxLength={500} value={message} onChange={event => setMessage(event.target.value)} placeholder={t.contact.messagePlaceholder}/>
              </div>
            </details>
            <p className="privacy-note">{t.contact.privacy}</p>
            <button className="button button--whatsapp" type="submit"><MessageCircle size={21} aria-hidden="true"/>{t.contact.submit}</button>
            {preparedLink && <div className="form-status" role="status"><CheckCircle2 size={21} aria-hidden="true"/><div>{t.contact.opened}<br/><a href={preparedLink} target="_blank" rel="noopener noreferrer">{t.contact.fallback}</a></div></div>}
          </form>
        </div>
        <div className="contact-alternatives">
          <div className="contact-methods">
            <a href={whatsappLink(t.directMessage)} target="_blank" rel="noopener noreferrer" className="contact-method">
              <MessageCircle size={23} aria-hidden="true"/><span><small>{t.whatsapp}</small><strong>{business.phoneDisplay}</strong></span>
            </a>
            <a href={`tel:${business.phone}`} className="contact-method">
              <Phone size={23} aria-hidden="true"/><span><small>{t.contact.phone}</small><strong>{business.phoneDisplay}</strong></span>
            </a>
            <a href={`mailto:${business.email}`} className="contact-method">
              <Mail size={23} aria-hidden="true"/><span><small>{t.contact.email}</small><strong>{business.email}</strong></span>
            </a>
            <div className="contact-method contact-method--static">
              <MapPin size={23} aria-hidden="true"/><span><small>{t.contact.address}</small><strong>Mason Rd, {business.location}</strong></span>
            </div>
          </div>
          <div className="contact-social">
            <span>{t.contact.social}</span>
            <a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
}
