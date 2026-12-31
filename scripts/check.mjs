import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { business, copy, serviceIds, whatsappLink, leadMessage, quoteMessage, validPhone, validZip, validEmail, parseIncome, validBirthDate, maxBirthDateForMinAge, formatBirthDate, maskUsDate } = await server.ssrLoadModule('/src/content.ts');
  const { Header } = await server.ssrLoadModule('/src/components/Header.tsx');
  const { Hero, Insurance, About, Faq } = await server.ssrLoadModule('/src/components/Sections.tsx');
  const { QuoteWizard } = await server.ssrLoadModule('/src/components/QuoteWizard.tsx');
  const { Contact } = await server.ssrLoadModule('/src/components/Contact.tsx');
  const { MobileDock } = await server.ssrLoadModule('/src/components/MobileDock.tsx');
  assert.deepEqual(serviceIds, ['health', 'life', 'accident', 'supplemental']);
  assert(validPhone('+1 (832) 555-0100'));
  assert(!validPhone('123'));
  assert(!validPhone('letters 8325550100'));
  assert(validZip('77449'));
  assert(!validZip('7744'));
  assert(validEmail('maria@example.com'));
  assert(!validEmail('maria@invalid'));
  assert.equal(parseIncome('$45,000'), 45000);
  assert.equal(parseIncome('0'), 0);
  assert.equal(parseIncome('-100'), null);
  assert(validBirthDate('05/14/1990'));
  assert(!validBirthDate('14/05/1990'));
  assert(!validBirthDate('01/01/2099'));
  assert.equal(maskUsDate('05141990'), '05/14/1990');
  assert.equal(formatBirthDate('1990-05-14'), '05/14/1990');
  assert.equal(formatBirthDate('05/14/1990'), '05/14/1990');
  const refDate = new Date(2026, 11, 30); // 2026-12-30
  assert.equal(maxBirthDateForMinAge(18, refDate), '2008-12-30');
  assert(validBirthDate('12/30/2008', 18, refDate));
  assert(!validBirthDate('12/31/2008', 18, refDate));
  assert(validBirthDate('12/31/2008', 0, refDate));
  assert(validBirthDate('12/30/2026', 0, refDate));
  assert.equal(maxBirthDateForMinAge(18, new Date(2028, 1, 29)), '2010-02-28');
  for (const lang of ['es', 'en']) {
    const t = copy[lang];
    const html = [
      createElement(Header, { lang, t, setLang: () => {} }),
      createElement(Hero, { t }),
      createElement(Insurance, { t, onChoose: () => {} }),
      createElement(About, { t }),
      createElement(QuoteWizard, { t }),
      createElement(Faq, { t }),
      createElement(Contact, { t, chosen: null, selectionRevision: 0 }),
      createElement(MobileDock, { t }),
    ].map(renderToStaticMarkup).join('');
    assert.equal((html.match(/<article class="insurance-card /g) ?? []).length, 4);
    assert.equal((html.match(/<details name="insurance-faq"/g) ?? []).length, 5);
    assert.equal((html.match(/class="mobile-service-trigger"/g) ?? []).length, 4);
    assert.equal((html.match(/name="memberCount"/g) ?? []).length, 6);
    assert(html.includes('id="coverage-sheet"'));
    assert(html.includes('class="mobile-dock '));
    assert(html.includes('class="optional-message"'));
    assert(html.indexOf('class="contact-form-panel"') < html.indexOf('class="contact-alternatives"'));
    for (const file of ['sikiu-portrait.webp', 'sikiu-office.webp', 'business-card.webp', 'logo.webp', 'insurance-health.jpg', 'insurance-life.jpg', 'insurance-accident-v2.jpg', 'insurance-supplemental-v2.jpg']) {
      assert(existsSync('public/images/'+file));
      assert(html.includes('images/'+file));
    }
    for (const section of ['inicio', 'seguros', 'cotizacion', 'asesoria', 'preguntas', 'contacto']) assert(html.includes(`id="${section}"`));
    assert(html.includes(t.services.health.title));
    assert(html.includes(t.contact.formTitle));
    assert(html.includes('name="phone"'));
    assert(html.includes(business.email));
    assert(html.includes('https://wa.me/18329883659?text='));
    assert(html.includes('facebook.com/share/19SZr2YQbG/'));
    const message = leadMessage(t, 'Test User', '(832) 555-0100', 'life', 'Test & question');
    const url = new URL(whatsappLink(message));
    assert.equal(url.hostname, 'wa.me');
    assert.equal(url.pathname, '/18329883659');
    assert.equal(url.searchParams.get('text'), message);
    assert(message.includes(t.services.life.title));
    assert(message.includes('Test & question'));
    const qMessage = quoteMessage(t, [
      { firstName: 'Ana', lastName: 'López', birthDate: '05/14/1990', zipCode: '77449', email: 'ana@example.com', annualIncome: '35000' },
      { firstName: 'Luis', lastName: 'López', birthDate: '09/20/1988' },
    ]);
    const qUrl = new URL(whatsappLink(qMessage));
    assert.equal(qUrl.searchParams.get('text'), qMessage);
    assert(qMessage.includes('Ana López'));
    assert(qMessage.includes('Luis López'));
    assert(qMessage.includes('05/14/1990'));
    assert(qMessage.includes('09/20/1988'));
    assert(qMessage.includes('$35,000'));
    assert.equal(qMessage.match(new RegExp(t.quote.waZip, 'g'))?.length, 1);
    assert.equal(qMessage.match(new RegExp(t.quote.waEmail, 'g'))?.length, 1);
    assert.equal(qMessage.match(new RegExp(t.quote.waIncome, 'g'))?.length, 1);
    assert(html.includes(t.hero.heading));
  }
  console.log('PASS: React render in ES and EN, 4 insurance cards, 5 FAQs, quote wizard (1-6 members), mobile details sheet, quick contact dock, original assets, form-first mobile structure, contact links, valid phone/ZIP/email/income and WhatsApp message encoding.');
} finally {
  await server.close();
}
