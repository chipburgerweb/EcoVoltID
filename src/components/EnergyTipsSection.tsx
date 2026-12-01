import { ENERGY_TIPS } from '../data/ecovoltData';

export function EnergyTipsSection() {
  return (
    <section
      id="tips"
      className="border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">
            Edukasi Hemat Listrik
            <span aria-hidden="true" className="mx-2 text-amber-500">
              ·
            </span>
            Langkah Praktis Harian
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-950 text-balance">
            Empat Kebiasaan Sederhana untuk Menekan Beban Listrik Rumah
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600">
            Tidak perlu renovasi besar untuk mulai berhemat. Terapkan empat langkah
            berikut secara rutin agar konsumsi kWh turun signifikan dan perangkat
            elektronik lebih awet minim limbah.
          </p>
        </div>

        {/* 4 Editorial Tip Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2">
          {ENERGY_TIPS.map((tip) => (
            <article
              key={tip.number}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-200 hover:border-emerald-300 sm:p-8"
            >
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xl font-semibold text-amber-600 tabular-nums">
                    {tip.number}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight text-slate-950">
                    {tip.title}
                  </h3>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                  {tip.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-emerald-800">
                  {tip.impact}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {tip.actionNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
