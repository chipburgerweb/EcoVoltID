interface FooterProps {
  onOpenChat: (initialMessage?: string) => void;
}

export function Footer({ onOpenChat }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/90 bg-[#F7FAF8] py-12 text-slate-600">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#beranda"
              className="font-display text-xl font-bold tracking-tight text-emerald-950"
            >
              Eco<span className="text-emerald-600">Volt</span>
              <span className="text-amber-600">.id</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              EcoVolt Green Tech — Kampanye hemat energi rumah tangga, adopsi
              energi terbarukan, dan gaya hidup minim sampah untuk Indonesia
              yang lebih bersih.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm font-medium text-slate-700">
            <a
              href="#tips"
              className="transition-colors hover:text-emerald-700"
            >
              Tips Hemat Listrik
            </a>
            <a
              href="#energi-terbarukan"
              className="transition-colors hover:text-emerald-700"
            >
              Energi Terbarukan
            </a>
            <a
              href="#produk"
              className="transition-colors hover:text-emerald-700"
            >
              Produk
            </a>
            <a
              href="#simulasi"
              className="transition-colors hover:text-emerald-700"
            >
              Simulasi Hemat
            </a>
            <button
              type="button"
              onClick={() => onOpenChat()}
              className="text-emerald-700 transition-colors hover:text-emerald-900"
            >
              Tanya AI EcoTech
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-emerald-950/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} EcoVolt.id · EcoVolt Green Tech</p>
          <p>Hemat Energi Hari Ini · Bumi Lestari Esok Hari</p>
        </div>
      </div>
    </footer>
  );
}
