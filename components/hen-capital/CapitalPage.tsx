import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Poppins } from 'next/font/google'
import { CapitalHeader } from '@/components/hen-capital/CapitalHeader'
import { Counter, Reveal } from '@/components/motion'
import type { Content, Locale } from '@/lib/content'
import { henCapital } from '@/lib/hen-capital'
import { getLineDetail, lineFigures } from '@/lib/lines'

// Diseño propio de HEN Capital (línea de finanzas), inspirado en capitalpacifico.pe:
// Poppins, portada con foto azulada, tarjetas redondeadas, banda en degradado y flechas encadenadas.
const poppins = Poppins({ variable: '--font-poppins', subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })

const navy = '#04223b'
const gradient = 'bg-[linear-gradient(110deg,#1f6f9a_0%,#0b4a7d_45%,#04223b_100%)]'
const pill = `inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_25px_-12px_rgba(4,34,59,.6)] transition-transform duration-300 hover:-translate-y-0.5 ${gradient}`

/** Título centrado con una parte en color de acento, como los de la referencia. */
function Heading({ lead, strong, text, accentFirst = false }: { lead: string; strong: string; text?: string; accentFirst?: boolean }) {
  return (
    <Reveal className="mx-auto max-w-[720px] text-center">
      <h2 className="text-[28px] font-bold leading-[1.25] md:text-[36px]" style={{ color: navy }}>
        <span className={accentFirst ? 'text-[#9a6f0a]' : ''}>{lead}</span>{' '}
        <span className={accentFirst ? '' : 'text-[#9a6f0a]'}>{strong}</span>
      </h2>
      {text && <p className="mx-auto mt-4 max-w-[560px] text-[15px] text-[#5b6472]">{text}</p>}
    </Reveal>
  )
}

/** Íconos de línea simples (24×24) */
const icons: Record<string, ReactNode> = {
  bank: <path d="M3 10h18M5 10v8m4.67-8v8m4.66-8v8M19 10v8M3 20h18M12 3 3 8h18l-9-5Z" />,
  growth: <path d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" />,
  chain: <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />,
  card: <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 3h18M7 15h4" />,
  people: <path d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1m17 0v-1a4 4 0 0 0-3-3.87M14 4.13a4 4 0 0 1 0 7.75M13.5 7.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />,
  mail: <path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" />,
  pin: <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
}
function Icon({ name, className = 'h-6 w-6' }: { name: keyof typeof icons; className?: string }) {
  return <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>
}

const serviceIcons = ['bank', 'growth', 'chain'] as const
// Sectores destacados con foto (índices en `sectors` de lines.ts) e imagen para cada uno
const featured = [
  { i: 0, img: '/img/torre-hen.jpg', icon: 'bank' }, { i: 2, img: '/img/mercados.jpg', icon: 'card' },
  { i: 3, img: '/img/grupo.jpg', icon: 'people' }, { i: 6, img: '/img/tecnologia.jpg', icon: 'chain' },
] as const

export function CapitalPage({ lang, c }: { lang: Locale; c: Content }) {
  const t = henCapital[lang]
  const detail = getLineDetail(lang, 'finanzas')!
  const line = c.businesses.find((b) => b.slug === 'finanzas')!
  const figures = lineFigures.finanzas
  const others = c.businesses.filter((b) => b.slug !== 'finanzas')

  return (
    <div className={`${poppins.variable} font-[family-name:var(--font-poppins)] text-[#5b6472]`}>
      <CapitalHeader lang={lang} nav={t.nav} group={t.group} />
      <main>
        {/* Portada: foto azulada, título centrado y recuadro translúcido */}
        <section className="relative isolate flex min-h-[640px] items-center overflow-hidden md:min-h-[86svh]">
          <Image src="/img/hero-lima.jpg" alt="" fill priority sizes="100vw" className="animate-kenburns -z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,34,59,.55)_0%,rgba(11,74,125,.55)_55%,rgba(4,34,59,.75)_100%)]" />
          <div className="mx-auto w-full max-w-[1180px] px-5 pb-16 pt-32 text-center">
            <Reveal y={24}>
              <h1 className="mx-auto max-w-[980px] text-[32px] font-light leading-[1.2] text-white md:text-[46px]">
                {t.hero.lead} <strong className="font-bold">{t.hero.strong}</strong>
              </h1>
            </Reveal>
            <Reveal delay={0.25} className="mx-auto mt-10 max-w-[580px] rounded-2xl bg-[#0b4a8f]/65 px-8 py-7 text-[15px] leading-[1.6] text-white/90 backdrop-blur-md">
              <p>{t.hero.text}</p>
            </Reveal>
          </div>
        </section>

        {/* Somos HEN Capital + foto con la tarjeta del respaldo del holding */}
        <section id="somos" className="mx-auto max-w-[1100px] scroll-mt-24 px-5 py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-14">
            <Reveal>
              <Image src="/img/hen-capital-marca.png" alt="" width={482} height={130} className="h-6 w-auto" />
              <h2 className="mt-5 text-[30px] font-bold leading-tight md:text-[38px]" style={{ color: navy }}>{t.about.title}</h2>
              <p className="mt-2 text-[18px] font-semibold leading-snug text-[#9a6f0a] md:text-[20px]">{t.about.subtitle}</p>
            </Reveal>
            <Reveal delay={0.15} className="space-y-4 text-[15px] leading-[1.7]">
              {detail.intro.map((p) => <p key={p}>{p}</p>)}
              <p className="font-medium" style={{ color: navy }}>{detail.focus}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative mt-14 overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/5] sm:aspect-[16/9]">
              <Image src="/img/torre-hen.jpg" alt={line.title} fill sizes="(min-width: 1100px) 1060px, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#04223b]/50 via-transparent to-transparent" />
            </div>
            <div className="absolute inset-x-3 bottom-3 grid gap-4 rounded-2xl bg-white/95 p-6 backdrop-blur md:inset-x-6 md:bottom-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] md:items-center md:gap-8 md:p-8">
              <p className="text-[18px] leading-snug md:text-[20px]" style={{ color: navy }}>
                {t.about.backedBy}<br /><strong className="font-bold">{t.about.holding}</strong>
              </p>
              <p className="text-[13px] leading-[1.65]">{t.about.holdingText}</p>
              <Image src="/img/logo-hen-holding-corp.png" alt="" width={872} height={387} className="hidden h-12 w-auto md:block" />
            </div>
          </Reveal>
        </section>

        {/* Ecosistema: banda en degradado con tres tarjetas encadenadas en flecha */}
        <section id="ecosistema" className="scroll-mt-24 px-2 md:px-3">
          <div className={`relative overflow-hidden rounded-3xl px-5 py-16 text-center text-white md:py-20 ${gradient}`}>
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/5" />
            <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-[50px] border-white/5" />
            <Reveal className="relative mx-auto max-w-[720px]">
              <p className="text-[13px] font-semibold text-[#e3bf6e]">{t.ecosystem.eyebrow}</p>
              <h2 className="mt-3 text-[28px] font-bold leading-[1.25] text-white md:text-[36px]">{t.ecosystem.title}</h2>
              <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-[1.7] text-white/85">{t.ecosystem.text}</p>
            </Reveal>
            <div className="relative mx-auto mt-12 grid max-w-[1000px] gap-3 md:grid-cols-3 md:gap-2">
              {t.ecosystem.short.map((name, i) => (
                <Reveal key={name} delay={0.15 + i * 0.15}
                  className={`flex h-[130px] items-center justify-center gap-3 rounded-xl bg-white px-10 md:h-[150px] md:rounded-none ${['md:chevron-first', 'md:chevron-mid', 'md:chevron-last'][i]}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eaf3fa] text-[#0b4a7d]"><Icon name={serviceIcons[i]} /></span>
                  <span className="text-left text-[19px] font-bold leading-tight md:text-[21px]" style={{ color: navy }}>{name}</span>
                </Reveal>
              ))}
            </div>
            <p className="relative mx-auto mt-8 max-w-[620px] text-[12px] text-white/75">{t.ecosystem.note}</p>
          </div>
        </section>

        {/* Servicios: tarjetas blancas con ícono en círculo */}
        <section id="servicios" className="mx-auto max-w-[1100px] scroll-mt-24 px-5 py-20 md:py-28">
          <Heading lead={t.services.lead} strong={t.services.strong} text={t.services.text} />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {detail.services.map((s, i) => (
              <Reveal key={s.title} as="article" delay={i * 0.12}
                className="rounded-2xl border border-[#e8eef4] bg-white p-8 shadow-[0_18px_40px_-28px_rgba(4,34,59,.35)] transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgba(4,34,59,.45)]">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf3fa] text-[#0b4a7d]"><Icon name={serviceIcons[i]} className="h-7 w-7" /></span>
                <h3 className="mt-6 text-[18px] font-semibold leading-snug" style={{ color: navy }}>{s.title}</h3>
                <p className="mt-3 text-[13.5px] leading-[1.75]">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Sectores: fotos escalonadas con ícono, sobre fondo celeste */}
        <section id="sectores" className="scroll-mt-24 bg-[#f1f8fd] py-20 md:py-24">
          <div className="px-5"><Heading lead={t.sectors.lead} strong={t.sectors.strong} text={t.sectors.text} /></div>
          <div className="mx-auto mt-12 grid max-w-[1500px] grid-cols-2 gap-3 px-2 md:grid-cols-4 md:gap-2 md:px-3">
            {featured.map((f, i) => (
              <Reveal key={f.i} delay={i * 0.1} className={i === 1 || i === 2 ? 'md:mt-16' : ''}>
                <div className="group relative aspect-[4/3.4] overflow-hidden rounded-2xl">
                  <Image src={f.img} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,74,125,.15),rgba(4,34,59,.75))]" />
                  <div className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-3 px-3 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b4a7d] shadow-lg"><Icon name={f.icon} /></span>
                    <span className="text-[15px] font-semibold text-white md:text-[17px]">{detail.sectors[f.i]}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-12 flex max-w-[900px] flex-wrap justify-center gap-2 px-5">
            {detail.sectors.map((s) => <span key={s} className="rounded-full border border-[#0b4a7d]/20 bg-white px-4 py-1.5 text-[13px] font-medium" style={{ color: navy }}>{s}</span>)}
          </Reveal>
        </section>

        {/* Cifras y empresas, en tarjetas celestes */}
        <section className="mx-auto max-w-[1100px] px-5 py-20 md:py-28">
          <Heading lead={t.figures.lead} strong={t.figures.strong} accentFirst />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {t.figures.labels.map((label, i) => (
              <Reveal key={label} delay={i * 0.1} className="rounded-xl bg-[#f1f8fd] px-6 py-7">
                <p className="text-[13px] font-semibold text-[#1f6f9a]">{label}</p>
                <p className="mt-2 text-[34px] font-bold leading-none md:text-[40px]" style={{ color: navy }}><Counter value={figures[i]} locale={lang} /></p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <h3 className="text-center text-[20px] font-bold" style={{ color: navy }}>{t.companies.title}</h3>
            <ul className="mx-auto mt-6 grid max-w-[700px] gap-4 sm:grid-cols-2">
              {line.companies.map((x) => (
                <li key={x.name} className="flex items-center justify-between rounded-xl border border-[#e8eef4] px-6 py-5 shadow-[0_18px_40px_-30px_rgba(4,34,59,.4)]">
                  <span className="text-[17px] font-semibold" style={{ color: navy }}>{x.name}</span>
                  {x.url
                    ? <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-[#9a6f0a]">↗</a>
                    : <span className="text-[11px] font-medium uppercase tracking-wider text-[#9a6f0a]">{t.companies.soon}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Llamado a contactar */}
        <section id="contacto-capital" className="scroll-mt-24 bg-[#f1f8fd] px-5 py-20">
          <Reveal className="mx-auto flex max-w-[1000px] flex-col items-center gap-6 text-center">
            <h2 className="text-[26px] font-bold md:text-[32px]" style={{ color: navy }}>{t.cta.title}</h2>
            <p className="max-w-[560px] text-[15px]">{t.cta.text}</p>
            <Link href={`/${lang}#contacto`} className={pill}>{t.cta.button} <span aria-hidden>→</span></Link>
          </Reveal>
        </section>
      </main>

      {/* Pie en degradado con el logo en blanco */}
      <footer className={`text-white bg-[linear-gradient(110deg,#04223b_0%,#0b4a7d_60%,#1f6f9a_100%)]`}>
        <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr_1.3fr_1fr]">
          <div>
            <Image src="/img/hen-capital-blanco.png" alt="HEN Capital" width={1570} height={274} className="h-8 w-auto" />
            <p className="mt-5 max-w-[260px] text-[13px] leading-[1.6] text-white/80">{t.footer.about}</p>
          </div>
          <div>
            <p className="text-[14px] font-semibold">{t.footer.links}</p>
            <ul className="mt-4 space-y-2 text-[13px] text-white/80">
              {t.nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-[14px] font-semibold">{t.footer.contact}</p>
            <ul className="mt-4 space-y-3 text-[13px] text-white/80">
              <li className="flex gap-2"><Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0" /><a href={`mailto:${c.company.email}`} className="hover:text-white">{c.company.email}</a></li>
              <li className="flex gap-2"><Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0" /><a href={`tel:${c.company.phone.replace(/\s/g, '')}`} className="hover:text-white">{c.company.phone}</a></li>
              <li className="flex gap-2"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0" />{c.company.address}</li>
            </ul>
            <Link href={`/${lang}`} className="mt-6 inline-flex rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[#04223b] transition-colors hover:bg-[#e3bf6e]">{t.footer.back} →</Link>
          </div>
          <div>
            <p className="text-[14px] font-semibold">{t.footer.lines}</p>
            <ul className="mt-4 space-y-2 text-[13px] text-white/80">
              {others.map((b) => <li key={b.slug}><Link href={`/${lang}/negocios/${b.slug}`} className="hover:text-white">{b.tag}</Link></li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-[1100px] px-5 py-5 text-[12px] text-white/60">© 2026 HEN Capital · HEN Holding Corp. {t.footer.rights}</p>
        </div>
      </footer>
    </div>
  )
}
