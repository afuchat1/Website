import type { Metadata } from 'next';
import GenericPageView from '@/views/GenericPage';

const BASE_URL = 'https://afuchat.com';

export const metadata: Metadata = {
  title: 'Security at ATL Uganda',
  description:
    'AfuChat is built with security in mind, using AES encryption with 256 bit keys at rest, TLS 1.3 in transit, zero knowledge architecture, and a dedicated security team. Your data is protected by design.',
  keywords: [
    'AfuChat security', 'AES encryption 256 bit', 'zero knowledge', 'end to end encryption', 'TLS 1.3',
    'data security', 'privacy', 'secure messaging',
  ],
  alternates: { canonical: `${BASE_URL}/security` },
  openGraph: {
  title: 'ATL Uganda Security Built In',
    description: 'AES encryption with 256 bit keys, zero knowledge architecture, TLS 1.3, and a dedicated security team.',
    url: `${BASE_URL}/security`,
    images: [{ url: '/illustrations/ill-sec-security.webp', width: 1200, height: 630, alt: 'AfuChat security architecture' }],
  },
};

export default function SecurityPage() {
  return <GenericPageView title="Security" type="security" />;
}
