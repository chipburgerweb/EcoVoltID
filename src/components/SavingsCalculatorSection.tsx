import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatRupiah } from '../data/ecovoltData';

interface SavingsCalculatorSectionProps {
  onOpenChat: (initialMessage?: string) => void;
}

const MIN_BILL = 200000;
const MAX_BILL = 3000000;
const STEP_BILL = 50000;
const SAVINGS_RATE = 0.35;
const PRESET_BILLS = [500000, 1000000, 1500000, 2500000];

export function SavingsCalculatorSection({
  onOpenChat,
}: SavingsCalculatorSectionProps) {
  const [monthlyBill, setMonthlyBill] = useState<number>(900000);

  const monthlySavings = Math.round(monthlyBill * SAVINGS_RATE);
  const annualSavings = monthlySavings * 12;
  const projectedNewBill = monthlyBill - monthlySavings;

  // Approximate PLN non-subsidi tariff ~Rp 1.445/kWh & ~0.85 kg CO2/kWh
  const estimatedKwhSavedPerYear = Math.round((annualSavings / 1445));
  const estimatedCo2KgSavedPerYear = Math.round(estimatedKwhSavedPerYear * 0.85);

  const sliderProgress =
    ((monthlyBill - MIN_BILL) / (MAX_BILL - MIN_BILL)) * 100;

  return (
    <section
      id="simulasi"
      className="border-t border-emerald-950/10 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-emerald-950 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Interactive Slider Controls */}
            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="text-sm font-medium text-amber-300">
                Kalkulator Simulasi Hemat Listrik
                <span aria-hidden="true" className="mx-2 text-emerald-500">
                  ·
                </span>
                Estimasi Efisiensi 35%
              </p>

              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-white text-balance">
                Hitung Berapa Rupiah yang Bisa Anda Selamatkan Setiap Tahun
              </h2>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                Geser nominal tagihan listrik bulanan rumah Anda untuk melihat
                proyeksi penghematan rutin 35% lewat kombinasi kebiasaan hemat
                daya dan perangkat hijau EcoVolt.
              </p>

              {/* Slider Block */}
              <div className="mt-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="monthly-bill-slider"
                    className="text-sm font-medium text-emerald-100"
                  >
                    Tagihan Listrik Bulanan Anda
                  </label>
                  <output
                    htmlFor="monthly-bill-slider"
                    className="font-mono text-2xl font-semibold text-amber-300 tabular-nums sm:text-3xl"
                  >
                    {formatRupiah(monthlyBill)}
                  </output>
                </div>

                <div className="mt-5">
                  <input
                    id="monthly-bill-slider"
                    type="range"
                    min={MIN_BILL}
                    max={MAX_BILL}
                    step={STEP_BILL}
                    value={monthlyBill}
                    onChange={(event) =>
                      setMonthlyBill(Number(event.target.value))
                    }
                    aria-label="Geser nominal tagihan listrik bulanan dalam Rupiah"
                    className="ecovolt-slider"
                    style={{
                      background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${sliderProgress}%, rgba(255, 255, 255, 0.2) ${sliderProgress}%, rgba(255, 255, 255, 0.2) 100%)`,
                    }}
                  />
                  <div className="mt-2.5 flex justify-between font-mono text-xs text-emerald-200/80 tabular-nums">
                    <span>{formatRupiah(MIN_BILL)}</span>
                    <span>{formatRupiah(MAX_BILL)}</span>
                  </div>
                </div>

                {/* Preset Quick Selection Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-medium text-emerald-200/80">
                    Pilih cepat:
                  </span>
                  {PRESET_BILLS.map((preset) => {
                    const isActive = monthlyBill === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMonthlyBill(preset)}
                        className={`min-h-9 rounded-lg px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors duration-150 tabular-nums ${
                          isActive
                            ? 'bg-amber-400 text-emerald-950 font-semibold'
                            : 'bg-emerald-900/90 text-emerald-100 hover:bg-emerald-800'
                        }`}
                      >
                        {formatRupiah(preset)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visual Bill Comparison Bar */}
              <div className="mt-9 border-t border-white/10 pt-7">
                <div className="flex items-center justify-between text-xs text-emerald-100/90">
                  <span>Perbandingan Estimasi Tagihan Bulanan</span>
                  <span className="font-mono font-medium text-amber-300 tabular-nums">
                    -35% Hemat
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  <div>
                    <div className="flex justify-between text-xs text-emerald-200/80">
                      <span>Tagihan saat ini</span>
                      <span className="font-mono tabular-nums">
                        {formatRupiah(monthlyBill)}
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-full rounded-full bg-emerald-500/70" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-white">
                      <span>Estimasi setelah hemat energi</span>
                      <span className="font-mono font-semibold text-amber-300 tabular-nums">
                        {formatRupiah(projectedNewBill)}
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[65%] rounded-full bg-amber-400 transition-all duration-200" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Results Panel */}
            <div className="flex flex-col justify-between border-t border-white/10 bg-emerald-900/55 p-7 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-12">
              <div className="space-y-7">
                <div>
                  <p className="text-xs font-medium text-emerald-200">
                    Potensi Hemat per Bulan (35%)
                  </p>
                  <p className="mt-1.5 font-mono text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl">
                    {formatRupiah(monthlySavings)}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-medium text-amber-300">
                    Potensi Hemat per Tahun (12 Bulan)
                  </p>
                  <p className="mt-1.5 font-mono text-4xl font-semibold tracking-tight text-amber-300 tabular-nums sm:text-[2.65rem]">
                    {formatRupiah(annualSavings)}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-medium text-emerald-200">
                    Estimasi Dampak Lingkungan per Tahun
                  </p>
                  <p className="mt-2 font-mono text-lg font-semibold text-white tabular-nums">
                    ± {estimatedCo2KgSavedPerYear.toLocaleString('id-ID')} kg CO₂
                    <span className="ml-2 font-sans text-sm font-normal text-emerald-200/85">
                      emisi berhasil ditekan
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-200/75">
                    Setara penghematan sekitar{' '}
                    <span className="font-mono text-emerald-100 tabular-nums">
                      {estimatedKwhSavedPerYear.toLocaleString('id-ID')} kWh
                    </span>{' '}
                    listrik rumah tangga setiap tahun.
                  </p>
                </div>
              </div>

              <div className="mt-9 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenChat(
                      `Halo EcoTech AI, tagihan listrik rumah saya sekitar ${formatRupiah(monthlyBill)} per bulan. Rekomendasi perangkat dan langkah apa agar bisa hemat ${formatRupiah(monthlySavings)}/bulan?`
                    )
                  }
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-emerald-950 whitespace-nowrap transition-colors duration-150 hover:bg-amber-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  Konsultasi Rencana Hemat ke AI
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
