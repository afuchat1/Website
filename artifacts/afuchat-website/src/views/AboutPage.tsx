import Footer from '@/components/layout/Footer';
import ProductLogo from '@/components/products/ProductLogo';
import { PRODUCT_DATA } from '@/data/products';

const ABOUT_PRODUCT_ORDER = [
  'afuchat',
  'afumail',
  'engagera',
  'afucloud',
  'afunews',
  'afumovies',
  'afumall',
  'afublog',
];

const ABOUT_PRODUCT_COPY: Record<string, string> = {
  afuchat:
    'is our messaging and social product, bringing together direct and group chats, stories, a social feed, short videos, voice calls, AI chat, and mini programs.',
  afumail:
    'is an email service with spam protection and custom-domain support. Optional single sign-on is available for products that support it.',
  engagera:
    'brings AI chat, live web search, image generation, and code execution together, with a public TypeScript SDK for chat and search integrations.',
  afucloud:
    'stores and automatically synchronizes files across devices, with zero-knowledge encryption and smart organization.',
  afunews:
    'helps people follow news through a personalized feed, real-time alerts, and offline reading.',
  afumovies:
    'offers 4K HDR streaming, offline viewing, and personalized recommendations.',
  afumall:
    'is a curated shopping marketplace with verified sellers, one-click checkout, and global shipping.',
  afublog:
    'gives writers and creators a distraction-free publishing space with typography options, audience analytics, and monetization tools.',
};

export default function AboutPage() {
  return (
    <main className="w-full">
      <section className="max-container container-pad py-14 sm:py-20">
        <article className="max-w-3xl">
          <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            About
          </h1>

          <div className="space-y-6 text-base leading-8 text-white/60 sm:text-lg">
            <p>
              AfuChat Technologies Limited is the company behind ATL Uganda. We create digital
              products with distinct purposes, so people can find a useful tool for a specific need
              rather than being expected to use one service for everything. Our messaging product
              is one part of this portfolio, not the name of the entire company.
            </p>

            <p>
              Our mission is to make useful digital tools more accessible by building focused
              products around real needs. Each product should be understandable and useful on its
              own. People should be able to choose the tools that fit them without being required
              to adopt an unrelated bundle. Where connecting products improves the experience, we
              make that option available.
            </p>

            <p>
              Our products address needs across communication, email, AI assistance, file storage,
              entertainment, news, shopping, and publishing. Instead of combining every function
              into one service, we give each product a clear role and let people decide which ones
              they want to use.
            </p>

            <div className="space-y-4">
              {ABOUT_PRODUCT_ORDER.map((id) => {
                const product = PRODUCT_DATA.find((item) => item.id === id);
                const description = ABOUT_PRODUCT_COPY[id];
                if (!product || !description) return null;

                const productForLogo = product.id === 'engagera'
                  ? { ...product, icon3d: '/illustrations/icon3d-afuai.webp' }
                  : product;

                return (
                  <div key={product.id} className="flex items-start gap-3">
                    <ProductLogo
                      product={productForLogo}
                      className="mt-1 h-7 w-7"
                      alt={`${product.name} logo`}
                    />
                    <p className="min-w-0">
                      <strong className="font-semibold text-white">{product.name}</strong>{' '}
                      {description}
                    </p>
                  </div>
                );
              })}
            </div>

            <p>
              What distinguishes our approach is choice. Each product is designed to stand on its
              own, and using one does not require using the others. The portfolio gives people
              access to tools for different parts of digital life, while keeping their purposes
              separate and connections optional where available.
            </p>

            <p>
              AfuChat Technologies Limited continues to build this portfolio around practical
              needs. We aim to keep each product clear about what it does, improve it for the job
              it serves, and make it easier for people to choose the tools that are right for them.
            </p>
          </div>
        </article>
      </section>

      <Footer />
    </main>
  );
}
