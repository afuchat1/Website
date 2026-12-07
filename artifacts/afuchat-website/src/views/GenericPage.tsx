'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { PRODUCT_DATA } from '@/data/products';
import ProductLogo from '@/components/products/ProductLogo';
import {
  illSecCareers, illSecContact,
  illSecEnterprise, illSecHelp, illSecIdentity, illSecLeadership,
  illSecPress, illSecSecurity, illSecSitemap,
} from '@/data/illustrations';
import Footer from '@/components/layout/Footer';

interface GenericPageProps { title: string; type: string; }

const PAGE_CONTENT: Record<string, {
  accent: string;
  sections: { heading: string; body: string }[];
  illustration?: string;
}> = {
  leadership: {
    accent: '#6C63FF', illustration: illSecLeadership,
    sections: [
      { heading: 'Our approach', body: 'AfuChat Technologies Limited develops a portfolio of independent digital products, each with its own purpose and audience.' },
      { heading: 'Leadership information', body: 'We do not publish individual leadership biographies on this page. Company and product information is available throughout this website.' },
      { heading: 'Our values', body: 'We aim to build useful products, explain their capabilities clearly, and publish product and developer details only when they are verified.' },
    ],
  },
  enterprise: {
    accent: '#1F95FF', illustration: illSecEnterprise,
    sections: [
      { heading: 'Product availability', body: 'AfuChat Technologies Limited builds independent products for different use cases. Contact us to discuss a specific product and its current availability for your organization.' },
      { heading: 'Capabilities and security', body: 'Enterprise controls, certifications, hosting options, and data-handling practices vary by product. We publish these details only when they are verified and applicable; this page does not claim specific certifications or controls.' },
      { heading: 'Integrations and terms', body: 'Integration options and commercial terms depend on the product. Use a published developer reference where one exists, and confirm availability, support, and terms with our team before making a purchasing or implementation decision.' },
    ],
  },
  security: {
    accent: '#16C784', illustration: illSecSecurity,
    sections: [
      { heading: 'Product-specific security', body: 'Security controls and data handling can differ between AfuChat products. Check the relevant product documentation for published details; this page does not make encryption, certification, or hosting claims that are not documented for that product.' },
      { heading: 'Report a security concern', body: 'If you believe you have found a security issue in an AfuChat product, email security@afuchat.com. Please include the affected product and enough detail to understand the issue, but do not send passwords, verification codes, or sensitive personal data.' },
      { heading: 'Certifications and commitments', body: 'We will list third-party certifications, audit reports, and response commitments here only when they are verified and applicable. No certification or response-time guarantee is claimed on this page.' },
    ],
  },
  identity: {
    accent: '#8B5CF6', illustration: illSecIdentity,
    sections: [
      { heading: 'Your digital identity', body: 'AfuMail is AfuChat Technologies Limited’s email product. Account and sign-in features are described in the documentation for each product that supports them.' },
      { heading: 'How it works', body: 'Do not assume that one AfuMail account signs you into every AfuChat product. Check the relevant product’s current sign-in options before creating an account or connecting services.' },
      { heading: 'Privacy information', body: 'For product-specific information about account data and its use, consult the applicable product terms and privacy information.' },
    ],
  },
  careers: {
    accent: '#16C784', illustration: illSecCareers,
    sections: [
      { heading: 'Build with us', body: 'We welcome people interested in contributing to the development of AfuChat Technologies Limited’s digital products.' },
      { heading: 'How to get involved', body: 'Visit the contributor page for current contribution areas and the introduction process. These are exploratory opportunities, not a promise that every role is formally open.' },
      { heading: 'Before applying', body: 'Review the terms on the contributor page. Compensation, equity, and any role expectations are discussed separately and documented before commitment.' },
    ],
  },
  press: {
    accent: '#3B82F6', illustration: illSecPress,
    sections: [
      { heading: 'Media information', body: 'Journalists and creators can use the public product pages for current descriptions. Contact us to request approved brand assets or additional verified information.' },
      { heading: 'Announcements and coverage', body: 'We will share verified announcements and media coverage here when they are available.' },
      { heading: 'Press contact', body: 'For media enquiries, email press@afuchat.com. Please include your publication or project and the information you need.' },
    ],
  },
  help: {
    accent: '#14B8A6', illustration: illSecHelp,
    sections: [
      { heading: 'How can we help?', body: 'Browse the available help and product documentation for setup, features, and troubleshooting information.' },
      { heading: 'Contact support', body: 'If you cannot find an answer, email support@afuchat.com. Include the product name and steps that led to the issue; do not send passwords, verification codes, or payment credentials.' },
      { heading: 'Support availability', body: 'Support channels and response times depend on the product. This page does not promise a response-time commitment.' },
    ],
  },
  sitemap: {
    accent: '#64748B', illustration: illSecSitemap,
    sections: [
      { heading: 'Find your way around', body: 'A complete directory of every page across the AfuChat corporate site, including products, company information, developer resources, and legal documentation.' },
      { heading: 'Need something else?', body: 'If you cannot find a page you are looking for, visit our Help Center or contact our team directly.' },
    ],
  },
  contact: {
    accent: '#1F95FF', illustration: illSecContact,
    sections: [
      { heading: 'Get in touch', body: 'For product questions, support, or company enquiries, use the relevant contact channel below.' },
      { heading: 'Support', body: 'For product support, email support@afuchat.com. Include the product name and a short description of the issue. Response times depend on the product and are not guaranteed here.' },
      { heading: 'Partnerships', body: 'Interested in partnering with AfuChat? Visit our partners page or email partnerships@afuchat.com.' },
    ],
  },
  privacy: {
    accent: '#1F95FF',
    sections: [
      { heading: 'Information We Collect', body: 'We collect information to provide better services to all our users. This includes basic details like your account information, as well as usage data when you interact with our products.' },
      { heading: 'How We Use Your Data', body: 'Your privacy is paramount. We use the information we collect strictly to operate, maintain, and improve our services. We do not sell your personal data to third parties.' },
      { heading: 'Data Security', body: 'We implement industry standard security measures, including end to end encryption where applicable, to protect your personal information against unauthorized access, alteration, or destruction.' },
    ],
  },
  terms: {
    accent: '#6C63FF',
    sections: [
      { heading: 'Acceptance of Terms', body: 'By accessing or using our products, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you may not access our services.' },
      { heading: 'User Responsibilities', body: 'You are responsible for your use of the services and for any content you provide. You must ensure your account information remains accurate and secure.' },
      { heading: 'Service Modifications', body: 'We reserve the right to modify or discontinue any part of our services at any time. We will provide reasonable notice of significant changes whenever possible.' },
    ],
  },
};

const EMAIL_ADDRESS = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

function renderEmailLinks(text: string) {
  return text.split(/([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi).map((part, index) => (
    EMAIL_ADDRESS.test(part)
      ? <a key={`${part}-${index}`} href={`mailto:${part}`} className="text-[#1F95FF] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F95FF]">{part}</a>
      : part
  ));
}

const fallback = {
  accent: '#1F95FF',
  sections: [
    { heading: 'Overview', body: 'AfuChat Technologies Limited builds independent digital products for different needs.' },
    { heading: 'Our commitment', body: 'Product capabilities and availability are described in the relevant product documentation.' },
  ],
};

export default function GenericPage({ title, type }: GenericPageProps) {
  const content = PAGE_CONTENT[type.toLowerCase()] ?? fallback;
  return (
    <div className="w-full min-h-screen">
      {/* Hero */}
      <div className="max-container container-pad pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight leading-tight">{title}</h1>
            <p className="text-lg text-white/50 max-w-xl leading-relaxed">{content.sections[0]?.body}</p>
          </motion.div>
          {'illustration' in content && content.illustration && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
              <img src={content.illustration} alt={title} className="w-full rounded-3xl shadow-2xl" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            </motion.div>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="max-container container-pad py-16">
        <div className="flex flex-col gap-16 max-w-3xl">
          {content.sections.slice(1).map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">{s.heading}</h2>
              <p className="text-white/50 leading-relaxed">{renderEmailLinks(s.body)}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Related products */}
      {!['privacy', 'terms'].includes(type) && (
        <div className="max-container container-pad py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <h2 className="text-2xl font-bold text-white tracking-tight">Explore our products</h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
            {PRODUCT_DATA.slice(0, 4).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Link href={p.path}>
                  <div className="flex items-center gap-3 group">
                    <ProductLogo product={p} alt={`${p.name} logo`} className="w-9 h-9" />
                    <span className="text-sm text-white/50 group-hover:text-white transition-colors">{p.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
