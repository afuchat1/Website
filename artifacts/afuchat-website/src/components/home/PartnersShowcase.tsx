'use client';

import { useState } from 'react';

type Partner = {
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
};

const PARTNERS: Partner[] = [
  {
    name: 'NGABO (MMA) Network & Ministries',
    description: 'A Ugandan ministry and community organization offering leadership training, counseling, technology awareness, and business coaching.',
    image: '/partners/ngabo.png',
    width: 567,
    height: 567,
  },
  {
    name: 'Honeybee Ministries',
    description: 'A Ugandan community organization supporting children with special needs, vulnerable young people, and families.',
    image: '/partners/honeybee-ministries.png',
    width: 395,
    height: 373,
  },
  {
    name: 'AJS Digital Services & IT Solutions',
    description: 'An Entebbe-based ICT training academy and digital services provider.',
    image: '/partners/ajs-digital-services.png',
    width: 484,
    height: 183,
  },
  {
    name: 'Mindset Media Radio',
    description: 'An Entebbe radio station with English- and Luganda-language programming, news, and community content.',
    image: '/partners/mindset-media-radio.png',
    width: 175,
    height: 180,
  },
  {
    name: 'Sabula Shoe Spot',
    description: 'A footwear retailer based in Uganda.',
    image: '/partners/sabula-shoe-spot.png',
    width: 174,
    height: 165,
  },
];

const partnerListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AfuChat Technologies Limited partners',
  itemListElement: PARTNERS.map((partner, index) => ({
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
  partner: Partner;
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
        tabIndex={duplicate ? -1 : 0}
        onClick={() => onToggle(partner.name)}
      >
        <span className="partner-logo-frame">
          <img
            src={partner.image}
            alt={`${partner.name} logo`}
            width={partner.width}
            height={partner.height}
            loading="lazy"
            decoding="async"
          />
        </span>
        {!duplicate && (
          <span className="sr-only">
            {partner.description} {colored ? 'Original colors shown.' : 'Activate to show original colors.'}
          </span>
        )}
      </button>
    </li>
  );
}

export default function PartnersShowcase() {
  const [coloredPartners, setColoredPartners] = useState<Set<string>>(() => new Set());

  function togglePartnerColor(name: string) {
    setColoredPartners((current) => {
      const next = new Set(current);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }

  return (
    <section className="partners-showcase" aria-labelledby="partners-showcase-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerListJsonLd) }}
      />
      <div className="partners-showcase-heading">
        <h2 id="partners-showcase-title">Our partners</h2>
      </div>
      <div className="partners-marquee" aria-label="Partner logos">
        <ul className="partners-track">
          {PARTNERS.map((partner) => (
            <PartnerCard
              key={partner.name}
              partner={partner}
              colored={coloredPartners.has(partner.name)}
              onToggle={togglePartnerColor}
            />
          ))}
          {PARTNERS.map((partner) => (
            <PartnerCard
              key={`${partner.name}-duplicate`}
              partner={partner}
              colored={coloredPartners.has(partner.name)}
              onToggle={togglePartnerColor}
              duplicate
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
