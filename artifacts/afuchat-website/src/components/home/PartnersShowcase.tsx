'use client';

import { useEffect, useState } from 'react';
import { PARTNER_BRANDS } from '@/data/partners';

const partnerListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AfuChat Technologies Limited partners',
  itemListElement: PARTNER_BRANDS.map((partner, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Organization',
      name: partner.name,
      description: partner.description,
    },
  })),
};

function PartnerCard({ partner, colored, onToggle, duplicate = false }: {
  partner: (typeof PARTNER_BRANDS)[number];
  colored: boolean;
  onToggle: (name: string) => void;
  duplicate?: boolean;
}) {
  return (
    <li className="partner-track-item" aria-hidden={duplicate || undefined}>
      <button
        type="button"
        className="partner-logo-toggle"
        aria-pressed={colored}
        aria-label={`${colored ? 'Show gray' : 'Show original colors for'} ${partner.name}`}
        tabIndex={duplicate ? -1 : 0}
        onClick={() => onToggle(partner.name)}
      >
        <span className={`partner-logo-frame${colored ? ' is-colored' : ''}`}>
          <img
            src={partner.image}
            alt={`${partner.name} logo`}
            width={partner.width}
            height={partner.height}
            loading="lazy"
            decoding="async"
          />
        </span>
      </button>
    </li>
  );
}

export default function PartnersShowcase() {
  const [coloredPartner, setColoredPartner] = useState<string | null>(null);

  useEffect(() => {
    if (!coloredPartner) return;

    const clearWhenClickingAway = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.partner-logo-toggle')) return;
      setColoredPartner(null);
    };

    document.addEventListener('pointerdown', clearWhenClickingAway);
    return () => document.removeEventListener('pointerdown', clearWhenClickingAway);
  }, [coloredPartner]);

  function togglePartnerColor(name: string) {
    setColoredPartner((current) => (current === name ? null : name));
  }

  return (
    <section className="partners-showcase" aria-labelledby="partners-showcase-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerListJsonLd) }}
      />
      <div className="partners-showcase-heading">
        <h2 id="partners-showcase-title">Our partners</h2>
        <p>
          We work alongside organizations across technology, community services, media, and retail.
          Their different strengths connect our products with the people and businesses they serve.
        </p>
      </div>
      <div className="partners-marquee" aria-label="Partner logos">
        <ul className="partners-track">
          {PARTNER_BRANDS.map((partner) => (
            <PartnerCard
              key={partner.name}
              partner={partner}
              colored={coloredPartner === partner.name}
              onToggle={togglePartnerColor}
            />
          ))}
          {PARTNER_BRANDS.map((partner) => (
            <PartnerCard
              key={`${partner.name}-duplicate`}
              partner={partner}
              colored={coloredPartner === partner.name}
              onToggle={togglePartnerColor}
              duplicate
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
