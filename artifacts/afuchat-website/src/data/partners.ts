export type PartnerBrand = {
  slug: string;
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
  website?: string;
};

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    slug: 'ngabo-mma-network-ministries',
    name: 'NGABO (MMA) Network & Ministries',
    description: 'A Ugandan ministry and community organization offering leadership training, counseling, technology awareness, and business coaching.',
    image: '/partners/ngabo.png',
    width: 567,
    height: 567,
    website: 'https://ngabomma.org',
  },
  {
    slug: 'honeybee-ministries',
    name: 'Honeybee Ministries',
    description: 'A Ugandan community organization supporting children with special needs, vulnerable young people, and families.',
    image: '/partners/honeybee-ministries.png',
    width: 395,
    height: 373,
    website: 'https://honeybeeministriesug.org',
  },
  {
    slug: 'ajs-digital-services',
    name: 'AJS Digital Services & IT Solutions',
    description: 'An ICT training academy and digital services provider based in Entebbe.',
    image: '/partners/ajs-digital-services.png',
    width: 484,
    height: 183,
    website: 'https://ajsdigitalservices.com',
  },
  {
    slug: 'mindset-media-radio',
    name: 'Mindset Media Radio',
    description: 'An Entebbe radio station with programming in English and Luganda, news, and community content.',
    image: '/partners/mindset-media-radio.png',
    width: 175,
    height: 180,
    website: 'https://mmradioug.org',
  },
  {
    slug: 'sabula-shoe-spot',
    name: 'Sabula Shoe Spot',
    description: 'A footwear retailer based in Uganda.',
    image: '/partners/sabula-shoe-spot.png',
    width: 174,
    height: 165,
  },
  {
    slug: 'kamorix',
    name: 'Kamorix',
    description: 'An automotive and industrial-equipment business in Gulu City, Uganda, sourcing vehicles, machinery, equipment, and automotive spare parts.',
    image: '/partners/kamorix.svg',
    width: 1200,
    height: 760,
    website: 'https://kamorix.com',
  },
];

const SITE_URL = 'https://afuchat.com';

export const PARTNER_LIST_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AfuChat Technologies Limited partners',
  numberOfItems: PARTNER_BRANDS.length,
  itemListElement: PARTNER_BRANDS.map((partner, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/partners#partner-${partner.slug}`,
      url: partner.website ?? `${SITE_URL}/partners#partner-${partner.slug}`,
      name: partner.name,
      description: `${partner.name} is a partner of AfuChat Technologies Limited. ${partner.description}`,
    },
  })),
};
