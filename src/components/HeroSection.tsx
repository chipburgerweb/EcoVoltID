import { ArrowRight, MessageSquareText } from 'lucide-react';
import { HERO_FACTS, HERO_IMAGE } from '../data/ecovoltData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenChat: (initialMessage?: string) => void;
}

export function HeroSection({ onOpenChat }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-emerald-700">
              EcoVolt Green Tech
              <span aria-hidden="true" className="mx-2 text-amber-500">
                ·
              </span>
              Kampanye Hemat Energi &amp; Minim Sampah
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.1vw,3.55rem)] font-bold leading-[1.08] tracking-tight text-slate-950 text-balance">
              Pangkas Tagihan Listrik Hingga{' '}
              <span className="text-emerald-700">50%</span> dengan Teknologi Hijau
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Mulai langkah nyata menuju gaya hidup minim sampah dari rumah sendiri.
              Padukan kebiasaan hemat daya, perangkat pintar berumur panjang, dan
              energi terbarukan untuk menjaga dompet sekaligus bumi tetap lestari.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#produk"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Lihat Produk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenChat()}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amber-500/60 bg-amber-50/70 px-6 py-3 text-sm font-semibold text-emerald-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-amber-500 hover:bg-amber-100/80 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <MessageSquareText
                  className="h-4 w-4 text-amber-700"
                  aria-hidden="true"
                />
                Buka Chat AI
              </button>
            </div>
          </div>

          {/* Right Architectural Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200/80 bg-emerald-950 sm:min-h-[380px]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="EcoVolt Green Tech Home"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-950/80 via-emerald-950/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <p className="text-sm font-medium text-white/95">
                  Hunian modern bertenaga surya · Efisiensi energi sepanjang tahun
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Fact Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-emerald-950/10 rounded-2xl border border-emerald-950/10 bg-[#F7FAF8] sm:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="p-6 sm:p-7">
              <p className="font-mono text-3xl font-semibold tracking-tight text-emerald-800 tabular-nums sm:text-4xl">
                {fact.value}
              </p>
              <p className="mt-2 font-display text-base font-semibold text-slate-900">
                {fact.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
