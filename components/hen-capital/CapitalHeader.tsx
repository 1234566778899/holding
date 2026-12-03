'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@/lib/content'

type Nav = { href: string; label: string }[]

/** Cabecera de HEN Capital: transparente sobre la portada y blanca al bajar, como capitalpacifico.pe. */
export function CapitalHeader({ lang, nav, group }: { lang: Locale; nav: Nav; group: string }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const other = lang === 'es' ? 'en' : 'es'
  const link = `text-[14px] font-medium transition-colors ${solid ? 'text-[#04223b] hover:text-[#1f6f9a]' : 'text-white hover:text-white/70'}`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-white/95 shadow-[0_8px_30px_-12px_rgba(4,34,59,.25)] backdrop-blur' : 'bg-transparent'}`}>
      <div className={`mx-auto flex max-w-[1180px] items-center justify-between px-5 transition-all duration-500 ${solid ? 'py-3' : 'py-6'}`}>
        <Link href={`/${lang}/negocios/finanzas`} aria-label="HEN Capital" className="relative block h-7 w-[160px] md:h-8 md:w-[184px]">
          <Image src="/img/hen-capital-blanco.png" alt="HEN Capital" fill priority sizes="184px" className={`object-contain object-left transition-opacity duration-500 ${solid ? 'opacity-0' : 'opacity-100'}`} />
          <Image src="/img/hen-capital.png" alt="" fill sizes="184px" className={`object-contain object-left transition-opacity duration-500 ${solid ? 'opacity-100' : 'opacity-0'}`} />
        </Link>
        <nav aria-label="HEN Capital" className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => <li key={n.href}><a href={n.href} className={link}>{n.label}</a></li>)}
          </ul>
          <Link href={`/${lang}`} className={`hidden text-[14px] font-semibold md:block ${solid ? 'text-[#9a6f0a]' : 'text-[#e3bf6e]'}`}>{group} ↗</Link>
          <Link href={`/${other}/negocios/finanzas`} hrefLang={other}
            className={`rounded-full border px-3 py-1 text-[12px] font-semibold uppercase transition-colors ${solid ? 'border-[#04223b]/30 text-[#04223b] hover:bg-[#04223b] hover:text-white' : 'border-white/50 text-white hover:bg-white hover:text-[#04223b]'}`}>
            {other}
          </Link>
        </nav>
      </div>
    </header>
  )
}
