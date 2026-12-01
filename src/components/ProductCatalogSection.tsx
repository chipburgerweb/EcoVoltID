import { MessageCircle } from 'lucide-react';
import { ECO_PRODUCTS, formatRupiah } from '../data/ecovoltData';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogSectionProps {
  onOpenChat: (initialMessage?: string) => void;
}

export function ProductCatalogSection({
  onOpenChat,
}: ProductCatalogSectionProps) {
  return (
    <section
      id="produk"
      className="border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700">
            Katalog Produk EcoVolt
            <span aria-hidden="true" className="mx-2 text-amber-500">
              ·
            </span>
            Perangkat Pintar Hemat Daya
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-slate-950 text-balance">
            Teknologi Hijau Praktis yang Langsung Terasa di Tagihan Bulan Ini
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600">
            Dirancang awet untuk mengurangi limbah elektronik rumah tangga dan
            mudah dipasang tanpa perlu teknisi khusus.
          </p>
        </div>

        {/* 3 Product Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:mt-12 md:grid-cols-3">
          {ECO_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-colors duration-200 hover:border-emerald-300"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <ResilientImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {product.category}
                    <span aria-hidden="true" className="mx-1.5 text-amber-500">
                      ·
                    </span>
                    <span className="text-emerald-700">{product.savingsNote}</span>
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-slate-950">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-slate-500">
                    {product.specLine}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      Harga Satuan
                    </span>
                    <p className="font-mono text-2xl font-semibold tracking-tight text-emerald-900 tabular-nums">
                      {formatRupiah(product.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenChat(
                        `Halo EcoTech AI, saya ingin tanya detail dan cara pesan ${product.name} (${formatRupiah(product.price)}).`
                      )
                    }
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-emerald-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Tanya AI / Pesan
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
