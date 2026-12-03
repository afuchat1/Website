import type { Metadata } from 'next';
import Footer from '@/components/layout/Footer';

const BASE_URL = 'https://afuchat.com';
const LOGO_PATH = '/assets/atl-uganda-logo.svg';

export const metadata: Metadata = {
  title: 'ATL Uganda Logos — Official Logo Download',
  description:
    'Download the official ATL Uganda logo as a transparent, scalable SVG for websites, media, and partner materials.',
  alternates: { canonical: `${BASE_URL}/logos` },
  openGraph: {
    title: 'ATL Uganda Logos — Official Logo Download',
    description: 'Download the official ATL Uganda logo as a transparent, scalable SVG.',
    url: `${BASE_URL}/logos`,
    images: [
      {
        url: '/assets/atl-uganda-og.png',
        width: 1200,
        height: 630,
        alt: 'ATL Uganda logo and official brand name',
      },
    ],
  },
};

export default function LogosPage() {
  return (
    <div className="min-h-screen text-white">
      <section className="max-container container-pad pt-20 pb-12 sm:pt-28 sm:pb-16">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          Official asset
        </p>
        <h1 className="mb-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          ATL Uganda logos
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
          Download the original ATL Uganda symbol as a clean, transparent SVG. It is a vector file, so it stays sharp at any size.
        </p>
      </section>

      <section className="max-container container-pad pb-20 sm:pb-28" aria-labelledby="logo-download-heading">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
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
                <h2 id="logo-download-heading" className="text-xl font-bold">Official logo symbol</h2>
                <p className="mt-1 text-sm text-white/50">SVG · 512 × 512 · transparent background</p>
              </div>
              <a
                href={LOGO_PATH}
                download="atl-uganda-logo.svg"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-blue-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                Download original SVG
              </a>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="text-xl font-bold">Using the logo</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              The download is the original single-color vector, with no background. Place it on a light surface for the supplied black version.
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-sm font-semibold text-white/85">File details</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/45">Format</dt>
                  <dd className="text-white/80">SVG vector</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/45">Canvas</dt>
                  <dd className="text-white/80">512 × 512 px</dd>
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
