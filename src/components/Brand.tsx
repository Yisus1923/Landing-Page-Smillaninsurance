import { business, imagePath } from '../content';

export function Brand({ small = false }: { small?: boolean }) {
  return (
    <a className={`brand ${small ? 'brand--small' : ''}`} href="#inicio" aria-label="SM Insurance — Sikiu Millán">
      <span className="brand-mark"><img src={imagePath('logo.webp')} alt="" /></span>
      <span className="brand-wordmark"><strong>{business.name}</strong><small>SM INSURANCE</small></span>
    </a>
  );
}
