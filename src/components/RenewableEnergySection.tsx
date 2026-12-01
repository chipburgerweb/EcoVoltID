import { ArrowUpRight, Check } from 'lucide-react';
import { RENEWABLE_OPTIONS } from '../data/ecovoltData';
import { ResilientImage } from './ResilientImage';

interface RenewableEnergySectionProps {
  onOpenChat: (initialMessage?: string) => void;
}

export function RenewableEnergySection({
  onOpenChat,
}: RenewableEnergySectionProps) {
  return (
    <section
      id="energi-terbarukan"
      className="border-t border-emerald-950/10 bg-[#F6FAF8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700">
              Energi Terbarukan Rumah Tangga
              <span aria-hidden="true" className="mx-2 text-amber-500">
                ·
              </span>
              Mandiri &amp; Bersih
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-950 text-balance">
              Bangkitkan Listrik Hijau Langsung dari Atap dan Lingkungan Anda
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Kombinasi tenaga surya dan angin mikro membantu keluarga beralih dari
            ketergantungan listrik fosil menuju sumber bersih bebas polusi.
          </p>
        </div>

        {/* 2 Feature Cards: Solar Panel & Micro Wind Turbine */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-2">
          {RENEWABLE_OPTIONS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold text-amber-700">
                    {item.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {item.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                    {item.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {item.metricLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-emerald-900 tabular-nums">
                      {item.metricValue}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChat(item.aiPrompt)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-sm font-semibold text-emerald-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-emerald-300 hover:bg-emerald-100/80"
                  >
                    Tanya AI Detailnya
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
