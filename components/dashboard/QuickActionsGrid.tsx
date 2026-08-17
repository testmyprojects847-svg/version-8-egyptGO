'use client'

import Link from 'next/link'
import { Compass, Heart, Luggage, UserRound } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { routes } from '@/lib/routes'
import type { MessageKey } from '@/providers/LanguageProvider'

export function QuickActionsGrid({ onOpenProfile }: { onOpenProfile: () => void }) {
  const { t } = useLanguage()

  const tiles: {
    key: string
    icon: React.ComponentType<{ className?: string }>
    label: MessageKey
    desc: MessageKey
    tone: string
    iconTone: string
    href?: string
    onClick?: () => void
  }[] = [
    { key: 'tours', icon: Compass, label: 'exploreTours', desc: 'discoverAmazingTours', tone: 'bg-secondary', iconTone: 'text-secondary-foreground', href: routes.tours },
    { key: 'bookings', icon: Luggage, label: 'myBookings', desc: 'myBookingsDesc', tone: 'bg-gold-soft', iconTone: 'text-gold', href: `${routes.dashboard}?section=trips` },
    { key: 'favorites', icon: Heart, label: 'myFavorites', desc: 'myFavoritesDesc', tone: 'bg-destructive/10', iconTone: 'text-destructive', href: `${routes.dashboard}?section=favorites` },
    { key: 'profile', icon: UserRound, label: 'myProfile', desc: 'myProfileDesc', tone: 'bg-accent/10', iconTone: 'text-accent' },
  ]

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="mb-4 text-sm font-bold">{t('quickActions')}</h2>
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((tile) =>
          tile.href ? (
            <Link
              key={tile.key}
              href={tile.href}
              className={`rounded-2xl p-4 text-center transition-transform hover:-translate-y-0.5 ${tile.tone}`}
            >
              <tile.icon className={`mx-auto size-5 ${tile.iconTone}`} />
              <p className="mt-2 text-xs font-bold">{t(tile.label)}</p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{t(tile.desc)}</p>
            </Link>
          ) : (
            <button
              key={tile.key}
              type="button"
              onClick={onOpenProfile}
              className={`rounded-2xl p-4 text-center transition-transform hover:-translate-y-0.5 ${tile.tone}`}
            >
              <tile.icon className={`mx-auto size-5 ${tile.iconTone}`} />
              <p className="mt-2 text-xs font-bold">{t(tile.label)}</p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{t(tile.desc)}</p>
            </button>
          ),
        )}
      </div>
    </section>
  )
}