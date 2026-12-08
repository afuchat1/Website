'use client';

import { useEffect, useState } from 'react';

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
    description: 'An ICT training academy and digital services provider based in Entebbe.',
    image: '/partners/ajs-digital-services.png',
    width: 484,
    height: 183,
  },
  {
    name: 'Mindset Media Radio',
    description: 'An Entebbe radio station with programming in English and Luganda, news, and community content.',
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
  {
    name: 'Kamorix',
    description: 'A partner brand represented by its angular K emblem.',
    image: '/partners/kamorix.svg',
    width: 1200,
    height: 760,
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
      </div>
      <div className="partners-marquee" aria-label="Partner logos">
        <ul className="partners-track">
          {PARTNERS.map((partner) => (
            <PartnerCard
              key={partner.name}
              partner={partner}
              colored={coloredPartner === partner.name}
              onToggle={togglePartnerColor}
            />
          ))}
          {PARTNERS.map((partner) => (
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
