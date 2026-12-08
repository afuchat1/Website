
'use client';
import Link from 'next/link';
import HeroSection from '@/components/home/HeroSection';
import PartnersShowcase from '@/components/home/PartnersShowcase';
import ProductsSection from '@/components/home/ProductsSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import IdentitySection from '@/components/home/IdentitySection';
import FeaturesSection from '@/components/home/FeaturesSection';
import DeveloperSection from '@/components/home/DeveloperSection';
import CtaSection from '@/components/home/CtaSection';
import BrandLogo from '@/components/layout/BrandLogo';
import AfuChatStoreBadges from '@/components/layout/AfuChatStoreBadges';
import PartnerLogoStrip from '@/components/layout/PartnerLogoStrip';
import { PRODUCT_DATA } from '@/data/products';

function PageFooter() {
  const yr = new Date().getFullYear();
  return (
    <footer className="relative">
      <div className="max-container container-pad pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10 md:mb-14">
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <BrandLogo className="mb-5" />
            <p className="text-white/40 text-sm leading-relaxed mb-5">Independent products.<br />Built for the world.</p>
            <div className="flex items-center gap-3 flex-wrap mb-5">
              <AfuChatStoreBadges />
            </div>
            <p className="text-white/22 text-xs">AfuChat Technologies Limited</p>
          </div>
          <div>
            <h4 className="text-white/50 font-semibold text-xs uppercase tracking-widest mb-5">Products</h4>
            <ul className="flex flex-col gap-3.5">
              {PRODUCT_DATA.slice(0, 4).map(p => (
                <li key={p.id}>
                  <Link href={p.path} className="group flex items-center gap-2.5 text-sm text-white/38 transition-colors hover:text-white">
                    <p.icon aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-white/50 transition-colors group-hover:text-white" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/50 font-semibold text-xs uppercase tracking-widest mb-5">More</h4>
            <ul className="flex flex-col gap-3.5">
              {PRODUCT_DATA.slice(4, 8).map(p => (
                <li key={p.id}>
                  <Link href={p.path} className="group flex items-center gap-2.5 text-sm text-white/38 transition-colors hover:text-white">
                    <p.icon aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-white/50 transition-colors group-hover:text-white" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/50 font-semibold text-xs uppercase tracking-widest mb-5">Company</h4>
            <ul className="flex flex-col gap-3">{[{l:'About',h:'/about'},{l:'Developers',h:'/developers'},{l:'Partners',h:'/partners'},{l:'Reviews',h:'/reviews'},{l:'Careers',h:'/about/careers'}].map(x=><li key={x.h}><Link href={x.h} className="text-white/38 hover:text-white text-sm transition-colors">{x.l}</Link></li>)}</ul>
          </div>
        </div>
        <PartnerLogoStrip />
        <div className="border-t border-white/8 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/22 text-xs">© {yr} AfuChat Technologies Limited. All rights reserved.</p>
          <div className="flex items-center gap-5">{[{l:'Privacy Policy',h:'/legal/privacy'},{l:'Terms of Service',h:'/legal/terms'}].map(x=><Link key={x.h} href={x.h} className="text-white/28 hover:text-white/60 text-xs transition-colors">{x.l}</Link>)}</div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="relative flex flex-col w-full">
      <HeroSection />
      <PartnersShowcase />
      <ProductsSection />
      <ReviewsSection />
      <IdentitySection />
      <FeaturesSection />
      <DeveloperSection />
      <CtaSection />
      <PageFooter />
    </div>
  );
}
