import Footer from '@/components/layout/Footer';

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
              rather than being expected to use one service for everything. AfuChat is one product
              within this portfolio, not the name of the entire company.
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

            <p>
              <strong className="font-semibold text-white">AfuChat</strong> is our messaging and
              social product. It brings together direct and group chats, stories, a social feed,
              short videos, voice calls, AI chat, and mini programs.{' '}
              <strong className="font-semibold text-white">AfuMail</strong> is an email service
              with advanced spam protection and custom-domain support; it can also provide
              optional single sign-on across other AfuChat products.{' '}
              <strong className="font-semibold text-white">Engagera</strong> is a contextual AI
              assistant for contextual help, automated workflows, and voice recognition.{' '}
              <strong className="font-semibold text-white">AfuCloud</strong> is for storing and
              automatically synchronizing files across devices, with zero-knowledge encryption
              and smart organization.
            </p>

            <p>
              <strong className="font-semibold text-white">AfuNews</strong> helps people follow
              news through a personalized feed, with real-time alerts and offline reading.{' '}
              <strong className="font-semibold text-white">AfuMovies</strong> offers 4K HDR
              streaming, offline viewing, and personalized recommendations.{' '}
              <strong className="font-semibold text-white">AfuMall</strong> is a curated shopping
              marketplace with verified sellers, one-click checkout, and global shipping.
              <strong className="font-semibold text-white"> AfuBlog</strong> gives writers and
              creators a distraction-free publishing space with typography options, audience
              analytics, and monetization tools.
            </p>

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
