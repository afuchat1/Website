type Partner = {
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
  website?: string;
};

const PARTNERS: Partner[] = [
  {
    name: 'NGABO (MMA) Network & Ministries',
    description: 'A Ugandan ministry and community organization offering leadership training, counseling, technology awareness, and business coaching.',
    image: '/partners/ngabo.png',
    width: 567,
    height: 567,
    website: 'https://ngabomma.org/',
  },
  {
    name: 'Honeybee Ministries',
    description: 'A Ugandan community organization supporting children with special needs, vulnerable young people, and families.',
    image: '/partners/honeybee-ministries.png',
    width: 395,
    height: 373,
    website: 'https://www.honeybeeministriesug.org/',
  },
  {
    name: 'AJS Digital Services & IT Solutions',
    description: 'An Entebbe-based ICT training academy and digital services provider.',
    image: '/partners/ajs-digital-services.png',
    width: 484,
    height: 183,
    website: 'https://www.ajsdigitalservices.com/',
  },
  {
    name: 'Mindset Media Radio',
    description: 'An Entebbe radio station with English- and Luganda-language programming, news, and community content.',
    image: '/partners/mindset-media-radio.png',
    width: 175,
    height: 180,
    website: 'https://www.mmradioug.org/',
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
      ...(partner.website ? { url: partner.website } : {}),
    },
  })),
};

function PartnerCard({ partner, duplicate = false }: {
  partner: Partner;
  duplicate?: boolean;
}) {
  const content = (
    <>
      <span className="partner-logo-frame">
        <img
          src={partner.image}
          alt={duplicate ? '' : `${partner.name} logo — an AfuChat partner`}
          width={partner.width}
          height={partner.height}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className="partner-card-copy">
        <strong>{partner.name}</strong>
        <span>{partner.description}</span>
      </span>
      {!duplicate && <span className="partner-card-label">AfuChat partner</span>}
    </>
  );

  return (
    <li className="partner-track-item" aria-hidden={duplicate || undefined}>
      {partner.website && !duplicate ? (
        <a
          className="partner-card"
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${partner.name}, AfuChat partner. Visit official website.`}
        >
          {content}
        </a>
      ) : (
        <div className="partner-card">
          {content}
        </div>
      )}
    </li>
  );
}

export default function PartnersShowcase() {
  return (
    <section className="partners-showcase" aria-labelledby="partners-showcase-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerListJsonLd) }}
      />
      <div className="partners-showcase-heading">
        <div>
          <p className="partners-eyebrow">Working together</p>
          <h2 id="partners-showcase-title">Our partners</h2>
        </div>
        <p>Organizations and businesses we’re proud to work alongside.</p>
      </div>
      <div className="partners-marquee" aria-label="AfuChat Technologies Limited partners">
        <ul className="partners-track">
          {PARTNERS.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}
          {PARTNERS.map((partner) => <PartnerCard key={`${partner.name}-duplicate`} partner={partner} duplicate />)}
        </ul>
      </div>
    </section>
  );
}
