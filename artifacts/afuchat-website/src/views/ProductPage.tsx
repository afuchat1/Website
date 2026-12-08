'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Images, LayoutGrid, MessageCircle, Phone, Users } from 'lucide-react';
import { AFUCHAT_ORIGIN_LOGO, PRODUCT_DATA } from '@/data/products';
import { illSecEcosystem } from '@/data/illustrations';
import Footer from '@/components/layout/Footer';
import AfuChatStoreBadges from '@/components/layout/AfuChatStoreBadges';
import ProductLogo from '@/components/products/ProductLogo';
import NotFoundPage from '@/views/not-found';

const AFUCHAT_FEATURES = [
  {
    icon: MessageCircle,
    title: 'Conversations that keep moving',
    description: 'Start direct and group chats, share photos, videos, voice messages and files, and switch to a voice call when you want to talk.',
  },
  {
    icon: Images,
    title: 'Stories, posts and short videos',
    description: 'Share moments, follow social updates, and browse a dedicated feed for short videos and community posts.',
  },
  {
    icon: Users,
    title: 'Groups and communities',
    description: 'Bring people together in groups and channels, discover new people, and take part in communities around shared interests.',
  },
  {
    icon: Phone,
    title: 'Voice calls, right in the app',
    description: 'Move beyond text with voice calling built into the same app you use to chat and share.',
  },
  {
    icon: LayoutGrid,
    title: 'Useful tools in one place',
    description: 'Open AI chat, wallet and payment tools, and mini programs for services such as airtime, bills, transfers and ticket bookings.',
  },
];

export default function ProductPage({ id }: { id: string }) {
  const product = PRODUCT_DATA.find(p => p.id === id);
  if (!product) return <NotFoundPage />;
  const Icon = product.icon;
  const isAfuChat = product.id === 'afuchat';
  const otherProducts = PRODUCT_DATA.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="w-full min-h-screen">
      {/* Hero */}
      <div className="max-container container-pad pt-6 pb-12 sm:pt-14 sm:pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
            <div className="order-2 lg:order-1">
              {!isAfuChat && <Icon className="hidden sm:block w-8 h-8 mb-6" style={{ color: product.color }} />}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-1 tracking-tight">{product.name}</h1>
              <p className="text-[11px] uppercase tracking-widest font-bold text-white/30 mb-4">{product.category}</p>
              <p className="text-white/65 text-lg sm:text-xl font-semibold mb-4 leading-snug">{product.tagline}</p>
              <p className="text-white/55 text-base sm:text-lg leading-relaxed mb-8 max-w-md">{product.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {product.features.map(f => (
                  <span key={f} className="px-3 py-1.5 rounded-full text-xs font-semibold text-white/70 bg-white/8">{f}</span>
                ))}
              </div>
              {isAfuChat && (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href="/developers/docs/products/afuchat"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1F95FF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Explore AfuChat platform docs
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <a
                    href="mailto:support@afuchat.com"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1F95FF] transition-colors hover:underline hover:underline-offset-4"
                  >
                    Get product support
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              )}
              {!isAfuChat && product.documentationLinks && (
                <div className="flex flex-wrap gap-3">
                  {product.documentationLinks.map((documentation) => (
                    <Link
                      key={documentation.href}
                      href={documentation.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1F95FF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {documentation.title}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
              {isAfuChat && (
                <div className="mt-6">
                  <AfuChatStoreBadges showGooglePlay={false} showAppStoreComingSoon />
                </div>
              )}
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="flex w-full justify-center"
              >
                {isAfuChat ? (
                  <img
                    src={AFUCHAT_ORIGIN_LOGO}
                    alt="Official AfuChat product logo"
                    className="h-auto w-full max-w-[300px] object-contain"
                  />
                ) : (
                  <img src={product.illustration} alt={product.name} className="w-full max-w-sm drop-shadow-2xl" />
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {isAfuChat && (
        <section className="max-container container-pad pb-10 sm:pb-14" aria-labelledby="afuchat-features-title">
          <div className="mb-7 max-w-2xl sm:mb-9">
            <h2 id="afuchat-features-title" className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              A connected space for everyday life.
            </h2>
            <p className="text-sm leading-relaxed text-white/50 sm:text-base">
              AfuChat brings messaging, social sharing, communities and practical tools together, while keeping the experience familiar and easy to use.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {AFUCHAT_FEATURES.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-white/8 bg-white/[0.025] p-5 sm:p-6"
                >
                  <FeatureIcon aria-hidden="true" className="mb-4 h-5 w-5" style={{ color: product.color }} />
                  <h3 className="mb-2 text-base font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{feature.description}</p>
                </motion.article>
              );
            })}
          </div>
        </section>
      )}

      {!isAfuChat && product.pageDetails && (
        <section className="max-container container-pad pb-10 sm:pb-14" aria-labelledby="product-details-title">
          <div className="mb-7 max-w-3xl sm:mb-9">
            <h2 id="product-details-title" className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {product.pageDetails.heading}
            </h2>
            <p className="text-sm leading-relaxed text-white/50 sm:text-base">
              {product.pageDetails.introduction}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {product.pageDetails.features.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-white/8 bg-white/[0.025] p-5 sm:p-6"
              >
                <h3 className="mb-2 text-base font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      {!isAfuChat && product.documentationLinks && (
        <section className="max-container container-pad pb-10 sm:pb-14" aria-labelledby="product-documentation-title">
          <div className="mb-6 max-w-2xl">
            <h2 id="product-documentation-title" className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Product documentation
            </h2>
            <p className="text-sm leading-relaxed text-white/50 sm:text-base">
              Open the relevant guide for product capabilities, workflows, and current documentation status.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.documentationLinks.map((documentation) => (
              <Link
                key={documentation.href}
                href={documentation.href}
                className="group flex min-h-24 items-center justify-between gap-5 rounded-2xl border border-white/8 bg-white/[0.025] p-5 transition-colors hover:bg-white/[0.06]"
              >
                <span>
                  <strong className="block text-sm font-semibold text-white">{documentation.title}</strong>
                  <span className="mt-1 block text-sm leading-relaxed text-white/50">{documentation.description}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Other products */}
      <div className="max-container container-pad py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <h2 className="text-2xl font-bold text-white tracking-tight">Works even better together.</h2>
            <img src={illSecEcosystem} alt="AfuChat ecosystem" className="w-full max-w-xs drop-shadow-2xl hidden lg:block" loading="lazy" decoding="async" />
          </div>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
          {otherProducts.map((p, i) => (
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
      <Footer />
    </div>
  );
}
