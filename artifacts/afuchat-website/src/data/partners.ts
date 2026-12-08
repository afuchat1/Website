export type PartnerBrand = {
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
};

export const PARTNER_BRANDS: PartnerBrand[] = [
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
