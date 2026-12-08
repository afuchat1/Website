import { PARTNER_BRANDS } from '@/data/partners';

export default function PartnerLogoStrip() {
  return (
    <ul
      id="partner-logos-footer"
      aria-label="Partner logos"
      className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-white/8 py-5"
    >
      {PARTNER_BRANDS.map(partner => (
        <li key={partner.name}>
          <img
            src={partner.image}
            alt={`${partner.name} logo`}
            width={partner.width}
            height={partner.height}
            loading="eager"
            decoding="async"
            className="h-6 w-auto max-w-[4.5rem] object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
