'use client';
import { type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { illSecEcosystem, illSecContact } from '@/data/illustrations';
import { FileCheck2, Layers, MessageCircle, Puzzle } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import { PARTNER_BRANDS } from '@/data/partners';

function preparePartnerApplication(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const company = String(form.get('company') ?? '').trim();
  const email = String(form.get('email') ?? '').trim();
  const partnershipType = String(form.get('partnershipType') ?? '').trim();
  const message = String(form.get('message') ?? '').trim();
  const subject = `Partnership enquiry: ${company}`;
  const body = [
    'AfuChat Technologies Limited partnership enquiry',
    '',
    `Company: ${company}`,
    `Work email: ${email}`,
    `Partnership type: ${partnershipType}`,
    '',
    'Proposal:',
    message,
  ].join('\n');

  window.location.href = `mailto:partnerships@afuchat.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Partners() {
  return (
    <div className="w-full min-h-screen">
      {/* Hero */}
      <div className="max-container container-pad pt-12 pb-10 sm:pt-20 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight leading-tight">
              Build the future<br />with us.
            </h1>
            <p className="text-white/55 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              AfuChat Technologies Limited builds digital brands and provides infrastructure for
              partner platforms. We welcome product-development, hosting, technology, reseller,
              and media proposals. Share your goals so we can discuss fit, scope, and next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#apply" className="inline-flex items-center justify-center px-7 py-3.5 bg-[#F59E0B] text-[#1b1b1b] font-bold text-sm rounded-full hover:bg-[#D97706] transition-colors">
                Apply to partner
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center px-7 py-3.5 text-white/60 font-medium text-sm border border-white/10 rounded-full hover:text-white transition-colors">
                Contact team
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="flex justify-center">
            <img src={illSecEcosystem} alt="AfuChat partner ecosystem" className="w-full max-w-md drop-shadow-2xl" />
          </motion.div>
        </div>
      </div>

      <section aria-labelledby="partners-directory-title" className="max-container container-pad pb-16 sm:pb-20">
        <div className="mb-8 max-w-3xl">
          <h2 id="partners-directory-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
            Our partners
          </h2>
          <p className="text-[var(--platform-muted)] text-sm sm:text-base leading-relaxed">
            Our network includes brands built by ATL Uganda and organizations whose platforms we host
            on ATL Uganda infrastructure. The relationship varies by partner; each listing represents a
            real connection to AfuChat Technologies Limited.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNER_BRANDS.map((partner) => (
            <li id={`partner-${partner.slug}`} key={partner.slug} className="flex items-start gap-4">
              <img
                src={partner.image}
                alt={`${partner.name}, partner of AfuChat Technologies Limited`}
                width={partner.width}
                height={partner.height}
                loading="lazy"
                decoding="async"
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <h3 className="text-base font-semibold text-white">
                  {partner.website ? (
                    <a href={partner.website} rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-current">
                      {partner.name}
                    </a>
                  ) : partner.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--platform-muted)]">{partner.description}</p>
                <p className="mt-2 text-xs font-medium text-[var(--platform-muted)]">
                  Partner of AfuChat Technologies Limited
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Why partner */}
      <div className="max-container container-pad py-16 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Why build with us?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--platform-muted)] sm:text-base">
            We develop our own digital brands and host partner platforms on ATL Uganda infrastructure.
            Whether you need a product built, an existing platform hosted, or another defined
            collaboration, we agree on the scope and responsibilities before work begins.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8">
            {[
              { icon: Layers, color: '#1F95FF', title: 'Products built by ATL Uganda', desc: 'We create digital brands and products with a clear identity, audience, and purpose.' },
              { icon: Puzzle, color: '#16C784', title: 'ATL Uganda infrastructure', desc: 'We host partner platforms on ATL Uganda infrastructure, giving their digital services a place to run.' },
              { icon: MessageCircle, color: '#F59E0B', title: 'Build and hosting', desc: 'Where a project needs both, product development and hosting can be discussed together.' },
              { icon: FileCheck2, color: '#EC4899', title: 'Defined responsibilities', desc: 'We agree on development, hosting, operating responsibilities, and availability before work begins.' },
            ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <item.icon className="w-7 h-7 mb-3" style={{ color: item.color }} />
              <p className="text-white font-semibold text-sm mb-2">{item.title}</p>
              <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Programs */}
      <div className="max-container container-pad py-16 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Ways to work with ATL Uganda</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {[
              { title: 'Product Development', desc: 'Discuss building a digital product or brand with ATL Uganda. Project scope, responsibilities, and ownership are agreed before work begins.', link: 'Share a proposal →' },
              { title: 'Platform Hosting', desc: 'Discuss hosting an existing organization’s platform on ATL Uganda infrastructure. Requirements, availability, and responsibilities are confirmed before onboarding.', link: 'Share a proposal →' },
              { title: 'Technology Partners', desc: 'Discuss potential integrations. Work only with interfaces and technical documentation that are publicly available for the product involved.', link: 'Share a proposal →' },
              { title: 'Reseller Partners', desc: 'Explore whether one or more AfuChat products fit your customers. Product availability and commercial terms are confirmed before any agreement.', link: 'Share a proposal →' },
              { title: 'Media Partners', desc: 'Discuss content and distribution opportunities related to AfuNews or AfuMovies. Rights, regions, and terms must be agreed individually.', link: 'Share a proposal →' },
            ].map((track, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <h3 className="text-lg font-bold mb-3 text-white">{track.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{track.desc}</p>
              <a href="#apply" className="text-sm font-semibold text-white/70 transition-colors hover:text-white">{track.link}</a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Apply form */}
      <div id="apply" className="max-container container-pad py-16 sm:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 items-center">
          <div>
            <h2 className="text-[28px] leading-[1.2] sm:text-3xl font-bold text-white mb-4 tracking-tight">Ready to partner?</h2>
            <p className="text-[var(--platform-muted)] text-base mb-5 leading-relaxed">
              Tell us about your organization and proposal. Submitting opens an email draft to{' '}
              <a href="mailto:partnerships@afuchat.com" className="text-[#1F95FF] underline underline-offset-4">partnerships@afuchat.com</a>; review it and send it from your email app.
            </p>
            <form onSubmit={preparePartnerApplication} className="flex flex-col gap-4">
              <label className="grid gap-2 text-sm font-medium text-[var(--platform-ink)]" htmlFor="partner-company">
                Company name
                <input id="partner-company" name="company" type="text" required autoComplete="organization" className="rounded-xl border border-[var(--platform-border)] bg-[var(--platform-surface)] px-4 py-3 text-sm text-[var(--platform-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--platform-focus)]" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[var(--platform-ink)]" htmlFor="partner-email">
                Work email
                <input id="partner-email" name="email" type="email" required autoComplete="email" className="rounded-xl border border-[var(--platform-border)] bg-[var(--platform-surface)] px-4 py-3 text-sm text-[var(--platform-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--platform-focus)]" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[var(--platform-ink)]" htmlFor="partner-type">
                Partnership type
                <select id="partner-type" name="partnershipType" defaultValue="" required className="rounded-xl border border-[var(--platform-border)] bg-[var(--platform-surface)] px-4 py-3 text-sm text-[var(--platform-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--platform-focus)]">
                <option value="" disabled className="bg-[var(--platform-surface)] text-[var(--platform-ink)]">Select a partnership type</option>
                <option value="tech">Technology Partner</option>
                <option value="reseller">Reseller Partner</option>
                <option value="media">Media Partner</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-[var(--platform-ink)]" htmlFor="partner-message">
                How would you like to partner?
                <textarea id="partner-message" name="message" rows={4} required className="resize-y rounded-xl border border-[var(--platform-border)] bg-[var(--platform-surface)] px-4 py-3 text-sm text-[var(--platform-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--platform-focus)]" />
              </label>
              <button type="submit" className="px-6 py-3.5 bg-[#F59E0B] text-[#1b1b1b] font-bold rounded-full hover:bg-[#D97706] transition-colors mt-2">
                Submit Application
              </button>
            </form>
          </div>
          <div className="hidden lg:flex justify-center">
            <img src={illSecContact} alt="Contact us" className="w-full max-w-[300px] drop-shadow-2xl" loading="lazy" decoding="async" />
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
