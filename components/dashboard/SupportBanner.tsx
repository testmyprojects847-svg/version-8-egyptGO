'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Headset } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { routes } from '@/lib/routes'

export function SupportBanner() {
  const { t, isRtl } = useLanguage()

  return (
    <section className="relative overflow-hidden rounded-3xl">
      <div className="absolute inset-0">
        <Image src="/images/tours/luxor.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/85" />
      </div>
      <div className="relative flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold/20 text-gold">
            <Headset className="size-5" />
          </span>
          <div>
            <p className="text-base font-bold text-ink-foreground">{t('needHelpTitle')}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{t('needHelpDesc')}</p>
          </div>
        </div>
        <Link
          href={routes.contact}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gold px-4 py-2.5 text-xs font-bold text-gold-foreground"
        >
          {t('contactSupport')}
          <ArrowRight className={`size-3.5 ${isRtl ? 'rotate-180' : ''}`} />
        </Link>
      </div>
    </section>
  )
}