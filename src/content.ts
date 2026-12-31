export type Language = 'es' | 'en';
export type ServiceId = 'health' | 'life' | 'accident' | 'supplemental';

export type QuoteMember = {
  firstName: string;
  lastName: string;
  birthDate: string;
  zipCode?: string;
  email?: string;
  annualIncome?: string;
};

export const business = {
  name: 'Sikiu Millán',
  license: '3310737',
  phone: '+18329883659',
  phoneDisplay: '(832) 988-3659',
  whatsapp: '18329883659',
  email: 'smillaninsurance@gmail.com',
  instagram: 'https://www.instagram.com/smillaninsurance?knvt=ZXBwYjgwNjF0bmtp',
  facebook: 'https://www.facebook.com/share/19SZr2YQbG/',
  location: 'Katy, TX 77449',
} as const;

export const serviceIds: ServiceId[] = ['health', 'life', 'accident', 'supplemental'];

export const imagePath = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
export const whatsappLink = (message: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

type Service = { title: string; detail: string; description: string };
type Copy = {
  title: string; description: string; skip: string; nav: string[]; language: string; menu: string; closeMenu: string;
  license: string; agent: string; location: string; licenseTag: string;
  hero: { eyebrow: string; heading: string; mobileHeading: string; accent: string; intro: string; mobileIntro: string; primary: string; secondary: string; caption: string };
  benefits: { title: string; text: string }[];
  insurance: { eyebrow: string; title: string; description: string; mobileTitle: string; mobileDescription: string; action: string; more: string };
  services: Record<ServiceId, Service>;
  about: { eyebrow: string; title: string; text: string; point1: string; point2: string; card: string; portraitAlt: string };
  process: { title: string; steps: { title: string; text: string }[]; button: string };
  quote: {
    eyebrow: string; title: string; description: string;
    stepOf: string; stepMembers: string; stepMember: string; stepSummary: string;
    countTitle: string; countHint: string; memberSingular: string; memberPlural: string;
    memberTitle: string; memberSubtitlePrimary: string; memberSubtitleAdditional: string;
    firstName: string; firstNamePlaceholder: string;
    lastName: string; lastNamePlaceholder: string;
    birthDate: string; birthDatePlaceholder: string; birthDateAdultHint: string; birthDateHint: string;
    zipCode: string; zipPlaceholder: string;
    email: string; emailPlaceholder: string;
    income: string; incomePlaceholder: string; incomeHint: string;
    back: string; next: string; review: string; edit: string;
    summaryTitle: string; summaryText: string;
    privacy: string; submit: string; opened: string; fallback: string;
    errors: { required: string; birthDate: string; birthDateAdult: string; zipCode: string; email: string; income: string };
    waHeader: string; waMembers: string; waMember: string; waName: string; waBirthDate: string; waZip: string; waEmail: string; waIncome: string;
  };
  faq: { title: string; description: string; entries: { q: string; a: string }[] };
  contact: { eyebrow: string; title: string; mobileTitle: string; text: string; mobileText: string; phone: string; email: string; address: string; social: string; formTitle: string; mobileFormTitle: string; formText: string; mobileFormText: string; name: string; namePlaceholder: string; phoneLabel: string; phonePlaceholder: string; interest: string; choose: string; other: string; message: string; messagePlaceholder: string; optional: string; privacy: string; submit: string; opened: string; fallback: string; invalidPhone: string; request: string; namePrefix: string; phonePrefix: string; interestPrefix: string; messagePrefix: string };
  mobile: { details: string; closeDetails: string; quickContact: string; consultation: string; optionalMessage: string };
  whatsapp: string; directMessage: string; footer: { note: string; coverage: string; rights: string; contact: string; follow: string };
};

export const copy: Record<Language, Copy> = {
  es: {
    title: 'Sikiu Millán | Seguros en Estados Unidos',
    description: 'Asesoría gratuita de seguros en español e inglés con Sikiu Millán. Salud, vida, accidentes y coberturas complementarias en Estados Unidos.',
    skip: 'Ir al contenido', nav: ['Seguros', 'Cotización', 'Asesoría', 'Preguntas', 'Contacto'], language: 'Idioma', menu: 'Abrir menú', closeMenu: 'Cerrar menú',
    license: 'Licencia', agent: 'Agente de seguros licenciada', location: 'Katy, Texas', licenseTag: 'Lic. 3310737',
    hero: {
      eyebrow: 'ASESORÍA DE SEGUROS EN ESPAÑOL E INGLÉS',
      heading: 'Elige tu seguro', mobileHeading: 'Elige tu seguro', accent: 'con confianza.',
      intro: 'Soy Sikiu Millán. Te ayudo a entender tus opciones y encontrar una cobertura que se adapte a tu vida y a las necesidades de tu familia.',
      mobileIntro: 'Soy Sikiu Millán. Te ayudo a elegir protección para ti y tu familia.',
      primary: 'Solicitar asesoría gratis', secondary: 'Explorar seguros', caption: 'Sin costo ni compromiso • Licencia n.º 3310737'
    },
    benefits: [
      { title: 'Asesoría sin costo', text: 'Orientación personalizada' },
      { title: 'Atención directa', text: 'Habla conmigo, no con un call center' },
      { title: 'Todo Estados Unidos', text: 'Desde Katy, Texas' },
    ],
    insurance: { eyebrow: 'COBERTURAS', title: 'Protección para cada etapa de tu vida.', description: 'Conoce las opciones que puedes explorar conmigo. Te explico sus beneficios para que tomes una decisión informada.', mobileTitle: 'Seguros para cada etapa.', mobileDescription: 'Toca una cobertura para conocerla.', action: 'Consultar cobertura', more: '¿Buscas dental, visión u otra cobertura? Consulta por WhatsApp.' },
    services: {
      health: { title: 'Seguro de salud', detail: 'Marketplace · Medicare', description: 'Opciones de cobertura médica, hospitalización, medicamentos y cuidado preventivo, según el plan y tu elegibilidad.' },
      life: { title: 'Seguro de vida', detail: 'Temporal · Permanente · IUL', description: 'Alternativas para brindar respaldo económico a tus seres queridos cuando más lo necesiten.' },
      accident: { title: 'Seguro de accidentes', detail: 'Respaldo ante imprevistos', description: 'Beneficios que pueden ayudarte con gastos derivados de lesiones accidentales, según los términos de tu póliza.' },
      supplemental: { title: 'Seguros complementarios', detail: 'Hospitalización · Enfermedades críticas', description: 'Coberturas que pueden aportar apoyo económico adicional ante ciertas hospitalizaciones o diagnósticos cubiertos.' },
    },
    about: { eyebrow: 'CONOCE A SIKIU', title: 'Tu agente, a tu lado.', text: 'Elegir una póliza no tiene por qué ser complicado. Te acompaño personalmente para conocer tus necesidades, comparar opciones y entender la cobertura antes de tomar una decisión.', point1: 'Atención en español e inglés', point2: 'Agente licenciada · 3310737', card: 'Ver tarjeta de presentación', portraitAlt: 'Sikiu Millán en su oficina' },
    process: { title: 'Así de sencillo es comenzar.', steps: [
      { title: 'Hablemos', text: 'Cuéntame qué tipo de cobertura buscas y qué necesitas proteger.' },
      { title: 'Comparamos opciones', text: 'Revisamos los beneficios, los costos y las condiciones de los planes disponibles.' },
      { title: 'Tú decides', text: 'Te explico los siguientes pasos para elegir y solicitar la cobertura indicada.' },
    ], button: 'Comenzar mi asesoría' },
    quote: {
      eyebrow: 'COTIZACIÓN POR PASOS',
      title: 'Prepara tu cotización en minutos.',
      description: 'Selecciona cuántos miembros deseas incluir (de 1 a 6), completa sus datos y envía todo directamente a WhatsApp.',
      stepOf: 'Paso {current} de {total}',
      stepMembers: 'Miembros',
      stepMember: 'Miembro {n}',
      stepSummary: 'Resumen',
      countTitle: '¿Cuántos miembros deseas cotizar?',
      countHint: 'Puedes incluir de 1 a 6 personas en la misma solicitud.',
      memberSingular: 'miembro',
      memberPlural: 'miembros',
      memberTitle: 'Datos del miembro {n}',
      memberSubtitlePrimary: 'Completa tus datos, código postal, correo e ingresos anuales estimados del hogar.',
      memberSubtitleAdditional: 'Solo necesitamos su nombre, apellido y fecha de nacimiento.',
      firstName: 'Nombre',
      firstNamePlaceholder: 'Ej. María',
      lastName: 'Apellido',
      lastNamePlaceholder: 'Ej. García',
      birthDate: 'Fecha de nacimiento (MM/DD/AAAA)',
      birthDatePlaceholder: 'MM/DD/AAAA',
      birthDateAdultHint: 'Formato mes/día/año. Debe tener al menos 18 años (cabeza de familia).',
      birthDateHint: 'Formato mes/día/año (por ejemplo: 05/14/2015).',
      zipCode: 'Código postal',
      zipPlaceholder: 'Ej. 77449',
      email: 'Correo electrónico',
      emailPlaceholder: 'nombre@correo.com',
      income: 'Ingresos anuales estimados (USD)',
      incomePlaceholder: 'Ej. 35000',
      incomeHint: 'Puedes ingresar 0 si no tiene ingresos propios.',
      back: 'Anterior',
      next: 'Siguiente',
      review: 'Ver resumen',
      edit: 'Editar',
      summaryTitle: 'Revisa tu cotización',
      summaryText: 'Verifica los datos antes de continuar a WhatsApp.',
      privacy: 'No almacenamos estos datos en ningún servidor. Al continuar se abrirá WhatsApp con tu cotización lista para que pulses Enviar.',
      submit: 'Enviar cotización a WhatsApp',
      opened: 'Tu cotización está preparada. Pulsa Enviar en WhatsApp para compartirla con Sikiu.',
      fallback: 'Abrir WhatsApp de nuevo',
      errors: {
        required: 'Este campo es obligatorio.',
        birthDate: 'Ingresa una fecha válida en formato MM/DD/AAAA.',
        birthDateAdult: 'El miembro 1 (cabeza de familia) debe tener al menos 18 años.',
        zipCode: 'Ingresa un código postal válido de 5 dígitos.',
        email: 'Ingresa un correo electrónico válido.',
        income: 'Ingresa un monto anual válido (por ejemplo: 35000 o 0).',
      },
      waHeader: 'Hola Sikiu, quisiera solicitar una cotización con los siguientes datos:',
      waMembers: 'Cantidad de miembros',
      waMember: 'Miembro',
      waName: 'Nombre completo',
      waBirthDate: 'Fecha de nacimiento',
      waZip: 'Código postal',
      waEmail: 'Correo electrónico',
      waIncome: 'Ingresos anuales estimados',
    },
    faq: { title: 'Resolvamos tus dudas.', description: 'Lo que necesitas saber antes de solicitar tu asesoría.', entries: [
      { q: '¿La asesoría tiene algún costo?', a: 'No. La orientación personalizada de Sikiu no tiene costo ni compromiso de contratar un plan.' },
      { q: '¿Puedo solicitar asesoría si vivo fuera de Texas?', a: 'Sí. Ofrezco atención en todo Estados Unidos. Las opciones y la disponibilidad de pólizas dependen del estado, el producto y los requisitos aplicables.' },
      { q: '¿Puedo recibir atención en español o en inglés?', a: 'Sí, puedo acompañarte en el idioma que prefieras.' },
      { q: '¿Cómo sabré si puedo aplicar a un plan de Marketplace o Medicare?', a: 'Durante la asesoría revisaremos los requisitos aplicables a tu situación, la disponibilidad de planes y los períodos de inscripción correspondientes.' },
      { q: '¿Qué ocurre después de enviar mi solicitud?', a: 'Se abrirá WhatsApp con un mensaje preparado. Envíalo desde tu cuenta para iniciar la conversación conmigo. Si lo prefieres, también puedes llamar o enviar un correo.' },
    ] },
    contact: { eyebrow: 'ESTOY PARA AYUDARTE', title: 'Hablemos de tu protección.', mobileTitle: 'Hablemos de seguros.', mobileText: 'Completa los datos o escríbeme directamente.', text: 'Demos juntos el primer paso. Elige cómo comunicarte conmigo o prepara una solicitud por WhatsApp.', phone: 'Llamar', email: 'Escribir un correo', address: 'Ubicación', social: 'Sígueme', formTitle: 'Solicita tu asesoría gratuita', mobileFormTitle: 'Tu solicitud de asesoría', mobileFormText: 'Prepara tu mensaje de WhatsApp.', formText: 'Completa estos datos para preparar tu mensaje de WhatsApp.', name: 'Nombre completo', namePlaceholder: 'Tu nombre', phoneLabel: 'Teléfono', phonePlaceholder: '(832) 000-0000', interest: 'Seguro de interés', choose: 'Selecciona una opción', other: 'Otra cobertura / No estoy seguro', message: 'Mensaje', messagePlaceholder: '¿En qué puedo ayudarte?', optional: 'opcional', privacy: 'No incluyas información médica, financiera ni documentos sensibles. No almacenamos los datos de este formulario; WhatsApp se abrirá con tu mensaje.', submit: 'Continuar a WhatsApp', opened: 'Tu mensaje está preparado. Pulsa Enviar en WhatsApp para iniciar la conversación.', fallback: 'Abrir WhatsApp de nuevo', invalidPhone: 'Introduce un teléfono válido de 7 a 15 dígitos.', request: 'Hola Sikiu, me gustaría solicitar una asesoría gratuita.', namePrefix: 'Nombre', phonePrefix: 'Teléfono', interestPrefix: 'Seguro de interés', messagePrefix: 'Mensaje' },
    mobile: { details: 'Ver detalles', closeDetails: 'Cerrar detalles', quickContact: 'Contacto rápido', consultation: 'Asesoría gratis', optionalMessage: 'Añadir mensaje (opcional)' },
    whatsapp: 'WhatsApp', directMessage: 'Hola Sikiu, me gustaría recibir asesoría gratuita sobre seguros.',
    footer: { note: 'Agente de seguros licenciada · Lic. 3310737', coverage: 'Atención en todo Estados Unidos. La disponibilidad, elegibilidad, precios y beneficios varían según el estado, la aseguradora y la póliza. Este sitio ofrece información general y no garantiza cobertura ni beneficios.', rights: 'Todos los derechos reservados.', contact: 'Contacto', follow: 'Redes sociales' },
  },
  en: {
    title: 'Sikiu Millán | Insurance in the United States',
    description: 'Free personalized insurance guidance in English and Spanish with Sikiu Millán. Health, life, accident and supplemental insurance in the United States.',
    skip: 'Skip to content', nav: ['Insurance', 'Quote', 'Guidance', 'FAQs', 'Contact'], language: 'Language', menu: 'Open menu', closeMenu: 'Close menu',
    license: 'License', agent: 'Licensed insurance agent', location: 'Katy, Texas', licenseTag: 'Lic. 3310737',
    hero: { eyebrow: 'INSURANCE GUIDANCE IN ENGLISH & SPANISH', heading: 'Choose your insurance', mobileHeading: 'Choose your plan', accent: 'with confidence.', intro: 'I’m Sikiu Millán. I help you understand your options and find coverage that fits your life and your family’s needs.', mobileIntro: 'I’m Sikiu Millán. I help you choose protection for you and your family.', primary: 'Get free guidance', secondary: 'Explore insurance', caption: 'No cost or obligation • License no. 3310737' },
    benefits: [
      { title: 'Free guidance', text: 'Personalized support' },
      { title: 'Direct attention', text: 'Talk with me, not a call center' },
      { title: 'Across the United States', text: 'Based in Katy, Texas' },
    ],
    insurance: { eyebrow: 'COVERAGE', title: 'Protection for every stage of life.', description: 'Discover the coverage options we can explore together. I explain the benefits so you can make an informed decision.', mobileTitle: 'Insurance for every stage.', mobileDescription: 'Tap a coverage option to learn about it.', action: 'Ask about coverage', more: 'Looking for dental, vision or other coverage? Ask me on WhatsApp.' },
    services: {
      health: { title: 'Health insurance', detail: 'Marketplace · Medicare', description: 'Options for medical care, hospitalization, prescriptions and preventive services, based on your plan and eligibility.' },
      life: { title: 'Life insurance', detail: 'Term · Permanent · IUL', description: 'Options to help provide financial support for your loved ones when they need it most.' },
      accident: { title: 'Accident insurance', detail: 'Support for the unexpected', description: 'Benefits that may help with expenses related to accidental injuries, subject to the terms of your policy.' },
      supplemental: { title: 'Supplemental insurance', detail: 'Hospitalization · Critical illness', description: 'Coverage that may provide additional financial support for certain covered hospital stays or diagnoses.' },
    },
    about: { eyebrow: 'MEET SIKIU', title: 'Your agent, by your side.', text: 'Choosing a policy doesn’t have to be complicated. I work with you personally to understand your needs, compare options and explain the coverage before you decide.', point1: 'Support in English and Spanish', point2: 'Licensed insurance agent · 3310737', card: 'View my business card', portraitAlt: 'Sikiu Millán in her office' },
    process: { title: 'Getting started is simple.', steps: [
      { title: 'Let’s talk', text: 'Tell me what coverage you’re looking for and what you need to protect.' },
      { title: 'Compare your options', text: 'We review the benefits, costs and terms of available plans.' },
      { title: 'You decide', text: 'I explain the next steps for choosing and applying for suitable coverage.' },
    ], button: 'Start my consultation' },
    quote: {
      eyebrow: 'STEP-BY-STEP QUOTE',
      title: 'Prepare your quote in minutes.',
      description: 'Choose how many members to include (1 to 6), fill in their details, and send everything straight to WhatsApp.',
      stepOf: 'Step {current} of {total}',
      stepMembers: 'Members',
      stepMember: 'Member {n}',
      stepSummary: 'Summary',
      countTitle: 'How many members would you like to quote?',
      countHint: 'You can include 1 to 6 people in the same request.',
      memberSingular: 'member',
      memberPlural: 'members',
      memberTitle: 'Member {n} details',
      memberSubtitlePrimary: 'Enter your contact details, ZIP code, email, and estimated annual household income.',
      memberSubtitleAdditional: 'We only need their first name, last name, and date of birth.',
      firstName: 'First name',
      firstNamePlaceholder: 'e.g. Maria',
      lastName: 'Last name',
      lastNamePlaceholder: 'e.g. Garcia',
      birthDate: 'Date of birth (MM/DD/YYYY)',
      birthDatePlaceholder: 'MM/DD/YYYY',
      birthDateAdultHint: 'Month/day/year format. Must be at least 18 years old (head of household).',
      birthDateHint: 'Month/day/year format (for example: 05/14/2015).',
      zipCode: 'ZIP code',
      zipPlaceholder: 'e.g. 77449',
      email: 'Email address',
      emailPlaceholder: 'name@email.com',
      income: 'Estimated annual income (USD)',
      incomePlaceholder: 'e.g. 35000',
      incomeHint: 'You can enter 0 if they have no personal income.',
      back: 'Back',
      next: 'Next',
      review: 'Review summary',
      edit: 'Edit',
      summaryTitle: 'Review your quote',
      summaryText: 'Check the details before continuing to WhatsApp.',
      privacy: 'We do not store this information on any server. Continuing will open WhatsApp with your quote ready for you to tap Send.',
      submit: 'Send quote to WhatsApp',
      opened: 'Your quote is ready. Tap Send in WhatsApp to share it with Sikiu.',
      fallback: 'Open WhatsApp again',
      errors: {
        required: 'This field is required.',
        birthDate: 'Enter a valid date in MM/DD/YYYY format.',
        birthDateAdult: 'Member 1 (head of household) must be at least 18 years old.',
        zipCode: 'Enter a valid 5-digit ZIP code.',
        email: 'Enter a valid email address.',
        income: 'Enter a valid annual amount (for example: 35000 or 0).',
      },
      waHeader: 'Hello Sikiu, I would like to request a quote with the following details:',
      waMembers: 'Number of members',
      waMember: 'Member',
      waName: 'Full name',
      waBirthDate: 'Date of birth',
      waZip: 'ZIP code',
      waEmail: 'Email address',
      waIncome: 'Estimated annual income',
    },
    faq: { title: 'Your questions, answered.', description: 'What you need to know before requesting guidance.', entries: [
      { q: 'Is there a fee for the consultation?', a: 'No. Sikiu’s personalized guidance is free, with no obligation to purchase a plan.' },
      { q: 'Can I ask for guidance if I live outside Texas?', a: 'Yes. I offer assistance throughout the United States. Policy options and availability depend on the state, product and applicable requirements.' },
      { q: 'Can I receive assistance in English or Spanish?', a: 'Yes, I can assist you in whichever language you prefer.' },
      { q: 'How do I know if I can apply for a Marketplace or Medicare plan?', a: 'During your consultation, we can review the eligibility requirements that apply to you, available plans and applicable enrollment periods.' },
      { q: 'What happens after I submit my request?', a: 'WhatsApp will open with a prepared message. Send it from your account to start the conversation with me. You can also call or email instead.' },
    ] },
    contact: { eyebrow: 'HERE TO HELP', title: 'Let’s talk about your protection.', mobileTitle: 'Let’s talk insurance.', mobileText: 'Fill in the form or contact me directly.', text: 'Let’s take the first step together. Choose how to reach me or prepare a request via WhatsApp.', phone: 'Call me', email: 'Send an email', address: 'Location', social: 'Follow me', formTitle: 'Request free guidance', mobileFormTitle: 'Your consultation request', mobileFormText: 'Prepare your WhatsApp message.', formText: 'Fill in these details to prepare your WhatsApp message.', name: 'Full name', namePlaceholder: 'Your name', phoneLabel: 'Phone number', phonePlaceholder: '(832) 000-0000', interest: 'Insurance of interest', choose: 'Select an option', other: 'Other coverage / Not sure', message: 'Message', messagePlaceholder: 'How can I help you?', optional: 'optional', privacy: 'Do not include medical or financial information or sensitive documents. This form does not store your details; WhatsApp will open with your message.', submit: 'Continue to WhatsApp', opened: 'Your message is ready. Tap Send in WhatsApp to start the conversation.', fallback: 'Open WhatsApp again', invalidPhone: 'Enter a valid phone number with 7 to 15 digits.', request: 'Hello Sikiu, I would like to request free insurance guidance.', namePrefix: 'Name', phonePrefix: 'Phone', interestPrefix: 'Insurance of interest', messagePrefix: 'Message' },
    mobile: { details: 'View details', closeDetails: 'Close details', quickContact: 'Quick contact', consultation: 'Free guidance', optionalMessage: 'Add a message (optional)' },
    whatsapp: 'WhatsApp', directMessage: 'Hello Sikiu, I’d like to receive free insurance guidance.',
    footer: { note: 'Licensed insurance agent · Lic. 3310737', coverage: 'Assistance across the United States. Availability, eligibility, pricing and benefits vary by state, insurer and policy. This website provides general information and does not guarantee coverage or benefits.', rights: 'All rights reserved.', contact: 'Contact', follow: 'Social media' },
  },
};

export type SiteCopy = Copy;


export function validPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return /^[+\d\s().-]+$/.test(phone) && digits.length >= 7 && digits.length <= 15;
}

export function leadMessage(t: SiteCopy, name: string, phone: string, interest: ServiceId | 'other', message: string) {
  const label = interest === 'other' ? t.contact.other : t.services[interest].title;
  return [
    t.contact.request, '',
    `${t.contact.namePrefix}: ${name.trim()}`,
    `${t.contact.phonePrefix}: ${phone.trim()}`,
    `${t.contact.interestPrefix}: ${label}`,
    ...(message.trim() ? [`${t.contact.messagePrefix}: ${message.trim()}`] : []),
  ].join('\n');
}

export function validZip(zip: string) {
  return /^\d{5}$/.test(zip.trim());
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function parseIncome(raw: string): number | null {
  const normalized = raw.replace(/[$,\s]/g, '');
  if (!normalized || !/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value < 0 || value > 99999999) return null;
  return value;
}

export function maskUsDate(raw: string) {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function usDateToIso(value: string): string | null {
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
  if (!match) return null;
  const [, month, day, year] = match;
  return `${year}-${month}-${day}`;
}

export function maxBirthDateForMinAge(minAge = 0, reference = new Date()) {
  const targetYear = reference.getFullYear() - minAge;
  const month = reference.getMonth();
  const maxDayInMonth = new Date(Date.UTC(targetYear, month + 1, 0)).getUTCDate();
  const day = Math.min(reference.getDate(), maxDayInMonth);
  return `${targetYear}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function validBirthDate(value: string, minAge = 0, reference = new Date()) {
  const iso = usDateToIso(value);
  if (!iso) return false;
  const [year, month, day] = iso.split('-').map(Number);
  if (year < 1900) return false;
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== day) return false;
  return iso <= maxBirthDateForMinAge(minAge, reference);
}

export function formatUsd(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatBirthDate(dateValue: string) {
  const iso = usDateToIso(dateValue);
  if (!iso) return dateValue;
  const [year, month, day] = iso.split('-');
  return `${month}/${day}/${year}`;
}

export function quoteMessage(t: SiteCopy, members: QuoteMember[]) {
  const q = t.quote;
  const lines = [
    q.waHeader,
    `${q.waMembers}: ${members.length}`,
    '',
  ];
  members.forEach((member, index) => {
    lines.push(
      `*${q.waMember} ${index + 1}*`,
      `${q.waName}: ${member.firstName.trim()} ${member.lastName.trim()}`,
      `${q.waBirthDate}: ${formatBirthDate(member.birthDate)}`,
    );
    if (index === 0) {
      const income = parseIncome(member.annualIncome ?? '') ?? 0;
      lines.push(
        `${q.waZip}: ${(member.zipCode ?? '').trim()}`,
        `${q.waEmail}: ${(member.email ?? '').trim()}`,
        `${q.waIncome}: ${formatUsd(income)}`,
      );
    }
    lines.push('');
  });
  return lines.join('\n').trimEnd();
}
