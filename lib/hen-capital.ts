// Textos de la página de la línea de finanzas (/[lang]/negocios/finanzas), presentada con la marca HEN Capital
// y un diseño propio inspirado en capitalpacifico.pe. Los servicios, sectores y cifras salen de lines.ts.

import type { Locale } from './content'

const es = {
  nav: [
    { href: '#somos', label: 'Quiénes somos' }, { href: '#ecosistema', label: 'Ecosistema' },
    { href: '#servicios', label: 'Servicios' }, { href: '#sectores', label: 'Sectores' }, { href: '#contacto-capital', label: 'Contacto' },
  ],
  group: 'Grupo HEN',
  hero: {
    lead: 'Un ecosistema financiero que', strong: 'impulsa el crecimiento de empresas e inversiones',
    text: 'HEN Capital reúne entidades financieras, fintech, fondos de capital de riesgo y plataformas de finanzas digitales del Grupo HEN, con tecnología, formalidad y cumplimiento regulatorio en cada etapa.',
  },
  about: {
    title: 'Somos HEN Capital:', subtitle: 'Capital, estructura y cumplimiento para cada etapa de crecimiento',
    backedBy: 'Contamos con el respaldo de', holding: 'HEN Holding Corp',
    holdingText: 'Holding peruano con diez líneas de negocio en finanzas, inversiones, comercio exterior, tecnología, industria, entretenimiento, deporte y servicios, con operaciones en América Latina y Estados Unidos.',
  },
  ecosystem: {
    eyebrow: 'Nuestro ecosistema', title: 'Tres frentes financieros bajo un mismo propósito',
    text: 'Banca y fintech, capital de riesgo y finanzas digitales se complementan para acompañar a una empresa desde su primera ronda hasta su salida a bolsa.',
    short: ['Banca y fintech', 'Capital de riesgo', 'Finanzas digitales'],
    note: 'Cada empresa opera con sus propios canales, licencias y políticas, bajo la normativa que le corresponde.',
  },
  services: { lead: 'Construimos empresas financieras con', strong: 'propósito, capital y gestión responsable', text: 'Lo que hace cada frente del ecosistema.' },
  sectors: { lead: 'Sectores que', strong: 'atendemos', text: 'Invertimos y operamos en todo el ciclo financiero.' },
  figures: { lead: 'HEN Capital', strong: 'en cifras', labels: ['Empresas', 'Países', 'Colaboradores', 'Clientes'] },
  companies: { title: 'Empresas de HEN Capital', soon: 'Próximamente' },
  cta: { title: '¿Tienes un proyecto financiero?', text: 'Cuéntanos qué necesitas y el equipo de HEN Capital se pondrá en contacto contigo.', button: 'Contactar al equipo' },
  footer: {
    about: 'Línea de banca, fintech y ecosistemas de inversión de HEN Holding Corp.',
    links: 'Enlaces', contact: 'Contáctanos', lines: 'Otras líneas del grupo', back: 'Ir a grupohen.com',
    rights: 'Todos los derechos reservados.',
  },
}

const en: typeof es = {
  nav: [
    { href: '#somos', label: 'About us' }, { href: '#ecosistema', label: 'Ecosystem' },
    { href: '#servicios', label: 'Services' }, { href: '#sectores', label: 'Industries' }, { href: '#contacto-capital', label: 'Contact' },
  ],
  group: 'HEN Group',
  hero: {
    lead: 'A financial ecosystem that', strong: 'drives the growth of companies and investments',
    text: 'HEN Capital brings together the HEN Group’s financial institutions, fintech companies, venture capital funds and digital finance platforms, with technology, formality and regulatory compliance at every stage.',
  },
  about: {
    title: 'We are HEN Capital:', subtitle: 'Capital, structure and compliance for every stage of growth',
    backedBy: 'Backed by', holding: 'HEN Holding Corp',
    holdingText: 'A Peruvian holding company with ten business lines across finance, investments, foreign trade, technology, industry, entertainment, sport and services, operating in Latin America and the United States.',
  },
  ecosystem: {
    eyebrow: 'Our ecosystem', title: 'Three financial fronts, one shared purpose',
    text: 'Banking and fintech, venture capital and digital finance work together to support a company from its first funding round to its stock market listing.',
    short: ['Banking and fintech', 'Venture capital', 'Digital finance'],
    note: 'Each company runs its own channels, licences and policies, under the regulations that apply to it.',
  },
  services: { lead: 'We build financial companies with', strong: 'purpose, capital and responsible management', text: 'What each front of the ecosystem does.' },
  sectors: { lead: 'Industries', strong: 'we serve', text: 'We invest and operate across the whole financial cycle.' },
  figures: { lead: 'HEN Capital', strong: 'in figures', labels: ['Companies', 'Countries', 'Employees', 'Clients'] },
  companies: { title: 'HEN Capital companies', soon: 'Coming soon' },
  cta: { title: 'Have a financial project?', text: 'Tell us what you need and the HEN Capital team will get in touch.', button: 'Contact the team' },
  footer: {
    about: 'The banking, fintech and investment ecosystems line of HEN Holding Corp.',
    links: 'Links', contact: 'Contact us', lines: 'Other group lines', back: 'Go to grupohen.com',
    rights: 'All rights reserved.',
  },
}

export const henCapital: Record<Locale, typeof es> = { es, en }
