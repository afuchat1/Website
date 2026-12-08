import Footer from '@/components/layout/Footer';
import AfuChatBrandSymbol from '@/components/products/AfuChatBrandSymbol';
import { AFUCHAT_ORIGIN_LOGO } from '@/data/products';
import { createSeoMetadata } from '@/lib/seo';

const LOGO_PATH = '/assets/atl-uganda-logo.svg';
const AFUCHAT_LOGO_PATH = AFUCHAT_ORIGIN_LOGO;

export const metadata = createSeoMetadata({
  title: 'Official Brand Asset and Logo Downloads',
  description: 'Download the official ATL Uganda company logo and AfuChat product symbol as transparent SVG brand assets.',
  path: '/logos',
  keywords: ['ATL Uganda logo', 'AfuChat brand assets', 'logo download', 'brand guidelines'],
  imageAlt: 'ATL Uganda official brand and digital products',
});

export default function LogosPage() {
  return (
    <div className="min-h-screen text-white">
      <section className="max-container container-pad pt-20 pb-12 sm:pt-28 sm:pb-16">
        <h1 className="mb-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          Brand logos
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
          Download the ATL Uganda company logo and the AfuChat product symbol as transparent SVG files. Both are vector assets that stay sharp at any size.
        </p>
      </section>

      <section className="max-container container-pad pb-20 sm:pb-28" aria-labelledby="logo-download-heading">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
          <div className="grid gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <div className="flex min-h-72 items-center justify-center rounded-2xl bg-white p-8 sm:min-h-96">
                <img
                  src={LOGO_PATH}
                  alt="ATL Uganda official logo symbol"
                  width={256}
                  height={256}
                  className="h-44 w-44 object-contain sm:h-60 sm:w-60"
                />
              </div>
              <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 id="logo-download-heading" className="text-xl font-bold">ATL Uganda company logo</h2>
                  <p className="mt-1 text-sm text-white/50">SVG · 512 × 512 · transparent background</p>
                </div>
                <a
                  href={LOGO_PATH}
                  download="atl-uganda-logo.svg"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-blue-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
                >
                  Download ATL Uganda SVG
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <div className="flex min-h-72 items-center justify-center rounded-2xl bg-white p-8 sm:min-h-96">
                <AfuChatBrandSymbol
                  className="h-44 w-44 sm:h-60 sm:w-60"
                  label="AfuChat unified brand symbol"
                  color="#6C63FF"
                />
              </div>
              <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold">AfuChat product symbol</h2>
                  <p className="mt-1 text-sm text-white/50">SVG · 1254 × 1254 · currentColor · transparent background</p>
                </div>
                <a
                  href={AFUCHAT_LOGO_PATH}
                  download="afuchat-unified-brand-symbol.svg"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#6C63FF] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#5A50E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7A2FF]"
                >
                  Download AfuChat SVG
                </a>
              </div>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="text-xl font-bold">Using the brand logos</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              ATL Uganda is the company identity; AfuChat is a product identity. Use each mark for its corresponding brand. The AfuChat symbol uses the current text color when embedded inline and has a transparent background.
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-sm font-semibold text-white/85">AfuChat file details</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/45">Format</dt>
                  <dd className="text-white/80">SVG vector</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/45">Canvas</dt>
                  <dd className="text-white/80">1254 × 1254 px</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/45">Color</dt>
                  <dd className="text-white/80">Current text color</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/45">Background</dt>
                  <dd className="text-white/80">Transparent</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}
