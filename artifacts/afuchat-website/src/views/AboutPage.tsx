'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '@/components/layout/Footer';
import ProductLogo from '@/components/products/ProductLogo';
import { PRODUCT_DATA } from '@/data/products';
import { illSecAbout } from '@/data/illustrations';

const PRODUCT_GROUPS = [
  {
    title: 'Communication and productivity',
    description: 'Tools for conversations, email, practical AI assistance, and keeping files close at hand.',
    productIds: ['afuchat', 'afumail', 'engagera', 'afucloud'],
  },
  {
    title: 'Information and entertainment',
    description: 'Experiences for following news and finding something to watch.',
    productIds: ['afunews', 'afumovies'],
  },
  {
    title: 'Commerce and publishing',
    description: 'Dedicated products for shopping and sharing original work.',
    productIds: ['afumall', 'afublog'],
  },
];

const SOLUTION_AREAS = [
  {
    title: 'Communication is more than messaging',
    body: 'AfuChat brings direct and group conversations together with communities, social updates, stories, short videos, and useful in-app services.',
    products: 'AfuChat',
  },
  {
    title: 'Everyday work needs the right tools',
    body: 'Email, AI assistance, and cloud storage solve different jobs. We give each one a dedicated product instead of hiding them inside one oversized app.',
    products: 'AfuMail · Engagera · AfuCloud',
  },
  {
    title: 'People need ways to find and share information',
    body: 'AfuNews, AfuMovies, and AfuBlog serve distinct information, entertainment, and publishing needs.',
    products: 'AfuNews · AfuMovies · AfuBlog',
  },
  {
    title: 'Shopping and publishing deserve focused experiences',
    body: 'AfuMall gives shopping its own marketplace, while AfuBlog is built around writing and publishing.',
    products: 'AfuMall · AfuBlog',
  },
];

const PRINCIPLES = [
  {
    title: 'Clear purpose',
    body: 'Each product has a defined role, so people can understand what it is for and choose it deliberately.',
  },
  {
    title: 'Choice without a forced bundle',
    body: 'Use one product, several products, or none that do not fit. Our portfolio is designed to let people choose.',
  },
  {
    title: 'Independent products',
    body: 'Products are designed to stand on their own. Connections are optional and appear where they are useful, such as AfuMail’s optional sign-in connection.',
  },
  {
    title: 'A portfolio that can grow',
    body: 'Different needs can have different product experiences, without requiring every feature to live inside one app.',
  },
];

export default function AboutPage() {
  return (
    <main className="w-full">
      <section className="max-container container-pad pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white/45">
              ATL Uganda · AfuChat Technologies Limited
            </p>
            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Independent products for real digital needs.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              ATL Uganda is the public home of AfuChat Technologies Limited. We build eight focused
              products for communication, email, AI, cloud storage, entertainment, news, shopping,
              and publishing. Each has its own purpose; people can choose what they need without
              being forced into one bundle.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1F95FF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F95FF] focus-visible:ring-offset-2"
              >
                Explore our products
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/75 transition-colors hover:text-white"
              >
                Contact our team
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="flex justify-center lg:justify-end"
          >
            <img
              src={illSecAbout}
              alt="Two people connecting in front of a shared digital space"
              className="w-full max-w-xl rounded-3xl shadow-2xl"
              decoding="async"
            />
          </motion.div>
        </div>
      </section>

      <section id="mission" className="max-container container-pad border-t border-white/10 py-16 sm:py-20" aria-labelledby="mission-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white/40">Why we exist</p>
            <h2 id="mission-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our mission
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-white/80 sm:text-2xl">
              Make useful digital tools more accessible by building focused products around clear needs.
            </p>
            <p className="max-w-3xl leading-relaxed text-white/55">
              We believe people should be able to choose a product because it does a job they need,
              not because it unlocks a bundle of unrelated features. Each product should be useful
              on its own. Where a connection makes the experience better, we make that connection
              available without making the whole portfolio a requirement.
            </p>
            <div className="border-l-2 border-[#1F95FF] pl-5 pt-1">
              <h3 className="mb-2 font-semibold text-white">Our direction</h3>
              <p className="max-w-3xl leading-relaxed text-white/55">
                Build a growing portfolio of products with distinct purposes, and let them work
                alongside one another only where that genuinely helps the person using them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="problems" className="max-container container-pad border-t border-white/10 py-16 sm:py-20" aria-labelledby="problems-title">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white/40">The problems we work on</p>
          <h2 id="problems-title" className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Different needs deserve the right tool.
          </h2>
          <p className="leading-relaxed text-white/55">
            Digital life spans conversations, work, information, entertainment, commerce, and
            creativity. We organize our products around those needs so each experience can stay
            focused, understandable, and useful for its purpose.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-9 sm:grid-cols-2">
          {SOLUTION_AREAS.map((area) => (
            <article key={area.title} className="border-t border-white/10 pt-5">
              <h3 className="mb-2 text-lg font-semibold text-white">{area.title}</h3>
              <p className="leading-relaxed text-white/55">{area.body}</p>
              <p className="mt-3 text-sm font-semibold text-white/75">{area.products}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="max-container container-pad border-t border-white/10 py-16 sm:py-20" aria-labelledby="portfolio-title">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white/40">Our portfolio</p>
          <h2 id="portfolio-title" className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Eight products. Eight clear purposes.
          </h2>
          <p className="leading-relaxed text-white/55">
            AfuChat Technologies Limited is the company; AfuChat is one product in the portfolio.
            The products below have separate identities and pages, so you can see what each one is
            designed to do.
          </p>
        </div>

        <div className="space-y-12">
          {PRODUCT_GROUPS.map((group) => (
            <div key={group.title}>
              <div className="mb-4 max-w-2xl">
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                <p className="mt-2 leading-relaxed text-white/50">{group.description}</p>
              </div>
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {group.productIds.map((id) => {
                  const product = PRODUCT_DATA.find((item) => item.id === id);
                  if (!product) return null;
                  const ProductIcon = product.icon;

                  return (
                    <Link
                      key={product.id}
                      href={product.path}
                      className="group flex min-w-0 items-start gap-4 border-t border-white/10 py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F95FF] focus-visible:ring-offset-2"
                    >
                      {product.id === 'engagera' ? (
                        <span
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
                          style={{ backgroundColor: product.color }}
                        >
                          <ProductIcon className="h-6 w-6 text-white" aria-hidden="true" />
                        </span>
                      ) : (
                        <ProductLogo
                          product={product}
                          alt={`${product.name} logo`}
                          className="h-12 w-12"
                        />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <strong className="text-base font-semibold text-white transition-colors group-hover:text-[#1F95FF]">
                            {product.name}
                          </strong>
                          <span className="text-xs text-white/40">{product.category}</span>
                        </span>
                        <span className="mt-1 block text-sm font-medium text-white/70">{product.tagline}</span>
                        <span className="mt-2 block text-sm leading-relaxed text-white/50">{product.description}</span>
                        <span className="mt-2 block text-xs leading-relaxed text-white/40">
                          {product.features.join(' · ')}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-white/35 transition-all group-hover:translate-x-1 group-hover:text-[#1F95FF]"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="why-choose-us" className="max-container container-pad border-t border-white/10 py-16 sm:py-20" aria-labelledby="why-title">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white/40">Why choose our approach</p>
          <h2 id="why-title" className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A focused portfolio, not a forced suite.
          </h2>
          <p className="leading-relaxed text-white/55">
            Choose AfuChat Technologies Limited when you want products with distinct jobs and the
            freedom to decide which ones belong in your day-to-day tools.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-9 sm:grid-cols-2">
          {PRINCIPLES.map((principle, index) => (
            <article key={principle.title} className="border-t border-white/10 pt-5">
              <p className="mb-2 text-sm font-semibold text-[#1F95FF]">0{index + 1}</p>
              <h3 className="mb-2 text-lg font-semibold text-white">{principle.title}</h3>
              <p className="leading-relaxed text-white/55">{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="max-container container-pad border-t border-white/10 py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white/40">Where to go next</p>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Find the product that fits your need.
            </h2>
            <p className="leading-relaxed text-white/55">
              Explore the full portfolio, or contact AfuChat Technologies Limited with a product,
              partnership, or company enquiry.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-5">
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1F95FF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              View all products
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/75 transition-colors hover:text-white"
            >
              Contact us
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
