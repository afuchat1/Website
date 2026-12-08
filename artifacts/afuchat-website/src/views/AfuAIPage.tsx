
'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ScanSearch, BrainCircuit, Activity, Copy, Check, ArrowRight, Github } from 'lucide-react';
import { PRODUCT_DATA } from '@/data/products';
import BrandLogo from '@/components/layout/BrandLogo';

/* ─────────────────────────────────────────────
   COPY BUTTON
───────────────────────────────────────────── */
function CopyBtn({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const copy = () => { navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); };
  return (
    <button onClick={copy} className="absolute top-3 right-3 p-1.5 text-white/25 hover:text-white/55 transition-colors">
      {done ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

/* ─────────────────────────────────────────────
   CODE BLOCK
───────────────────────────────────────────── */
function Code({ code, lang = 'typescript' }: { code: string; lang?: string }) {
  return (
    <div className="relative rounded-lg bg-[#0d1117] overflow-hidden font-mono text-[12.5px] leading-relaxed">
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-white/[0.05]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/8" /><span className="w-2.5 h-2.5 rounded-full bg-white/8" /><span className="w-2.5 h-2.5 rounded-full bg-white/8" />
        <span className="ml-2 text-white/18 text-[10px] font-sans">{lang}</span>
      </div>
      <div className="p-4 overflow-x-auto"><pre className="text-white/65 whitespace-pre">{code}</pre></div>
      <CopyBtn text={code} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   DYNAMIC NPM VERSION
───────────────────────────────────────────── */
function useNpmVersion() {
  const [version, setVersion] = useState<string | null>(null);
  useEffect(() => {
    fetch('/api/npm-version')
      .then(r => r.json())
      .then(d => { if (d.version) setVersion(d.version); })
      .catch(() => null);
  }, []);
  return version;
}

/* ─────────────────────────────────────────────
   BRAND ICONS (inline SVG / img)
───────────────────────────────────────────── */
function NpmIcon({ className = 'h-3.5 w-auto' }: { className?: string }) {
  return (
    <img src="/assets/npm-brand.svg" alt="npm" className={className} />
  );
}
function EngageraIcon({ className = 'w-4 h-4 rounded' }: { className?: string }) {
  return <img src="/assets/engagera-favicon.png" alt="Engagera" className={className} />;
}
function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return <Github className={className} />;
}

/* ─────────────────────────────────────────────
   CODE EXAMPLES
───────────────────────────────────────────── */
const TABS = [
  { id: 'search', label: 'Web Search', icon: ScanSearch },
  { id: 'chat',   label: 'AI Chat',    icon: BrainCircuit },
  { id: 'stream', label: 'Streaming',  icon: Activity },
];
const CODE: Record<string, string> = {
  search:
`import Engagera from "@afuchat1/engagera";

const client = new Engagera({ apiKey: "eng_..." });

// AfuBot crawls the live web and returns cited sources
const result = await client.afubot.search(
  "SpaceX Starship latest launch"
);

console.log(result.answer);
result.sources.forEach(s => {
  console.log(s.title, s.url, s.image, s.snippet);
});`,

  chat:
`import Engagera from "@afuchat1/engagera";

const client = new Engagera({ apiKey: "eng_..." });

const reply = await client.chat.create({
  messages: [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user",   content: "What happened in tech this week?" },
  ],
  useAfuBot: true, // opt in to live web crawling for this request
});

console.log(reply.content);  // AI answer
console.log(reply.sources);  // present when AfuBot was enabled`,

  stream:
`import Engagera from "@afuchat1/engagera";

const client = new Engagera({ apiKey: "eng_..." });

// Stream text, sources, completion, and error events
for await (const event of client.chat.stream({
  messages: [{ role: "user", content: "Explain quantum computing" }],
})) {
  if (event.type === "text") process.stdout.write(event.text);
  if (event.type === "sources") console.log(event.sources);
  if (event.type === "done") console.log("\\nComplete", event.usage);
  if (event.type === "error") console.error(event.message);
}`,
};

/* ─────────────────────────────────────────────
   INLINE FOOTER
───────────────────────────────────────────── */
const _FG = '/assets/google_play_badge.png';
const ENGagera_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.engagera.mobile';
function PageFooter() {
  const yr = new Date().getFullYear();
  return (
    <footer className="relative">
      <div className="max-container container-pad pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10 md:mb-12">
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <BrandLogo className="mb-4" markClassName="h-7 w-7" nameClassName="text-base" />
            <p className="text-white/38 text-sm leading-relaxed mb-4">Independent products.<br />Built for the world.</p>
            <div className="flex items-center gap-3 flex-wrap mb-4">
              <a href={ENGagera_PLAY_URL} target="_blank" rel="noopener noreferrer" aria-label="Download the Engagera app on Google Play" className="flex flex-col gap-1">
                <span className="text-white/55 text-[10px] font-semibold uppercase tracking-widest">Download Engagera</span>
                <img src={_FG} alt="Get the Engagera app on Google Play" className="h-9 w-auto" loading="lazy" />
              </a>
            </div>
            <p className="text-white/20 text-xs">AfuChat Technologies Limited</p>
          </div>
          <div>
            <h4 className="text-white/40 font-semibold text-[10px] uppercase tracking-widest mb-4">Products</h4>
            <ul className="flex flex-col gap-3">
              {PRODUCT_DATA.slice(0, 4).map(p => (
                <li key={p.id}>
                  <Link href={p.path} className="group flex items-center gap-2 text-sm text-white/35 transition-colors hover:text-white">
                    <p.icon aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-white/50 transition-colors group-hover:text-white" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/40 font-semibold text-[10px] uppercase tracking-widest mb-4">More</h4>
            <ul className="flex flex-col gap-3">
              {PRODUCT_DATA.slice(4, 8).map(p => (
                <li key={p.id}>
                  <Link href={p.path} className="group flex items-center gap-2 text-sm text-white/35 transition-colors hover:text-white">
                    <p.icon aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-white/50 transition-colors group-hover:text-white" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/40 font-semibold text-[10px] uppercase tracking-widest mb-4">Company</h4>
            <ul className="flex flex-col gap-3">{[{l:'About',h:'/about'},{l:'Developers',h:'/developers'},{l:'Partners',h:'/partners'},{l:'Reviews',h:'/reviews'},{l:'Careers',h:'/about/careers'}].map(x=><li key={x.h}><Link href={x.h} className="text-white/35 hover:text-white text-sm transition-colors">{x.l}</Link></li>)}</ul>
          </div>
        </div>
        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs">© {yr} AfuChat Technologies Limited. All rights reserved.</p>
          <div className="flex items-center gap-5">{[{l:'Privacy',h:'/legal/privacy'},{l:'Terms',h:'/legal/terms'}].map(x=><Link key={x.h} href={x.h} className="text-white/22 hover:text-white/55 text-xs transition-colors">{x.l}</Link>)}</div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function AfuAIPage() {
  const [tab, setTab] = useState('search');
  const npmVersion = useNpmVersion();
  const product = PRODUCT_DATA.find(p => p.id === 'engagera')!;
  const others  = PRODUCT_DATA.filter(p => p.id !== 'engagera').slice(0, 6);

  return (
    <div className="w-full min-h-screen">

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className="max-container container-pad pt-10 pb-14 sm:pt-16 sm:pb-20">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="text-[2.6rem] sm:text-5xl lg:text-[3.25rem] font-extrabold text-white tracking-tight leading-[1.05] mb-4">
              Engagera,<br /><span>built for real work.</span>
            </h1>
            <p className="text-white/45 text-base leading-relaxed mb-7 max-w-[420px]">
              Engagera brings AI chat, live web search, image generation, and code execution together. Its published TypeScript SDK supports chat completions, streaming, and optional AfuBot web crawling.
            </p>

            {/* CTA row with favicon links */}
            <div className="flex flex-wrap items-center gap-5 mb-8">
              <a href="https://engagera.afuchat.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors">
                <EngageraIcon />
                Try Engagera
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.npmjs.com/package/@afuchat1/engagera" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/40 hover:text-white/70 font-medium text-sm transition-colors">
                <NpmIcon className="h-3 w-auto" />
                SDK
              </a>
              <a href="https://github.com/afuchat1/sdk" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/40 hover:text-white/70 font-medium text-sm transition-colors">
                <GithubIcon className="w-3.5 h-3.5" />
                SDK source
              </a>
              <Link href="/developers/docs/products/engagera"
                className="inline-flex items-center gap-2 text-white/65 hover:text-white font-semibold text-sm transition-colors">
                Product documentation
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Showcase highlights */}
            <div className="flex flex-wrap items-end gap-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full shrink-0 bg-green-400" />
                  <span className="text-white/30 text-[11px] uppercase tracking-widest font-semibold">Platform</span>
                </div>
                <p className="text-2xl font-extrabold tracking-tight text-white/70">Ready</p>
              </div>

              <div className="w-px h-8 bg-white/8 self-center" />

              <div>
                <p className="text-white/30 text-[11px] uppercase tracking-widest font-semibold mb-1">Capabilities</p>
                <p className="text-2xl font-extrabold tracking-tight text-white/70">4 capabilities</p>
              </div>

              <div className="w-px h-8 bg-white/8 self-center" />

              <div>
                <p className="text-white/30 text-[11px] uppercase tracking-widest font-semibold mb-1">Experience</p>
                <p className="text-2xl font-extrabold tracking-tight text-white/70">Real time</p>
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12, duration: 0.45 }}
            className="flex justify-center">
              <img src={product.illustration} alt="Engagera AI assistant" className="w-full max-w-[320px] drop-shadow-2xl" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          ENGAGERA PRODUCT
      ══════════════════════════════════════ */}
      <section className="max-container container-pad pb-14 sm:pb-20">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Meet Engagera.</h2>
            <a href="https://engagera.afuchat.com" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/25 hover:text-white/55 text-xs transition-colors">
              <EngageraIcon className="w-3.5 h-3.5 rounded" />
              engagera.afuchat.com
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20">

          {/* Left side: description and capabilities */}
          <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-white/42 text-sm leading-relaxed mb-10 max-w-md">
              Engagera combines AI assistance with tools for research and creation. In the SDK, live web crawling is an explicit option, so an application can choose when to add fresh web context to a chat request.
            </p>
            <div className="flex flex-col gap-7">
              {[
                { icon: ScanSearch,   color: '#F59E0B', title: 'AfuBot: Live Web Crawler',
                  desc: 'Searches live pages and returns an answer with source URLs, titles, images, and snippets. Use the returned source data to show where web context came from.' },
                { icon: BrainCircuit, color: '#60A5FA', title: 'AI Completions',
                  desc: 'Send multi-turn messages through the chat resource. Web crawling is opt-in through the useAfuBot request option.' },
                { icon: Activity,     color: '#A78BFA', title: 'Token by Token Streaming',
                  desc: 'The SDK streams text, source, completion, and error events so an interface can render output as it arrives.' },
              ].map((c, i) => (
                <motion.div key={c.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="flex gap-5 items-start">
                  <c.icon className="w-7 h-7 shrink-0 mt-0.5" style={{ color: c.color }} strokeWidth={1.75} />
                  <div>
                    <p className="text-white text-sm font-semibold mb-1">{c.title}</p>
                    <p className="text-white/38 text-[13px] leading-relaxed">{c.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side: product details */}
          <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}
            className="flex flex-col gap-8">

            <div>
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-semibold mb-3">Platform</p>
              <div className="flex items-center gap-3 mb-2">
                <EngageraIcon className="w-7 h-7 rounded-lg" />
                <p className="text-white text-xl font-bold">Engagera</p>
              </div>
              <p className="text-white/35 text-[13px] leading-relaxed mb-4">AI chat · Live web search · Image generation · Code execution</p>
              <a href="https://engagera.afuchat.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 text-sm font-semibold transition-colors">
                Open Engagera <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div>
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-semibold mb-3">Access and usage</p>
              <p className="text-white/35 text-[13px] leading-relaxed">
                Current account options, availability, and usage limits are shown in Engagera. Check there for the latest details.
              </p>
            </div>

            <div>
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-semibold mb-3">Models</p>
              <div className="flex flex-col gap-2 text-[13px]">
                {[
                  { model: 'engagera-lite', label: 'Engagera Lite', detail: 'Fast answers for lightweight tasks' },
                  { model: 'engagera-pro', label: 'Engagera Pro', detail: 'Default model for general tasks' },
                  { model: 'engagera-reason', label: 'Engagera Reason', detail: 'Deep reasoning and analysis' },
                  { model: 'engagera-code', label: 'Engagera Code', detail: 'Software engineering tasks' },
                  { model: 'engagera-vision', label: 'Engagera Vision', detail: 'Image and document understanding' },
                  { model: 'engagera-image', label: 'Engagera Image', detail: 'Image generation and editing' },
                ].map(r => (
                  <div key={r.model} className="flex items-baseline gap-3">
                    <span className="text-white/55 font-mono font-medium text-xs shrink-0">{r.label}</span>
                    <span className="text-white/30">{r.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product highlights */}
            <div>
              <div className="flex flex-col gap-5">
                <div>
                  <p className="text-[2.6rem] font-extrabold tracking-tight text-white leading-none">Live web</p>
                  <p className="text-white/35 text-sm mt-1">fresh context for every answer</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xl font-bold text-white/70">AI chat</p>
                    <p className="text-white/30 text-xs mt-0.5">conversations with multiple turns</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-white/70">Streaming</p>
                    <p className="text-white/30 text-xs mt-0.5">responsive output</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SDK
      ══════════════════════════════════════ */}
      <section className="max-container container-pad pb-14 sm:pb-20">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <div className="flex flex-wrap items-baseline gap-5 mb-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Build with Engagera.</h2>
            <div className="flex items-center gap-4">
              <a href="https://www.npmjs.com/package/@afuchat1/engagera" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/28 hover:text-white/60 text-xs transition-colors">
                <NpmIcon className="h-2.5 w-auto" />
                @afuchat1/engagera
              </a>
              <a href="https://github.com/afuchat1/sdk" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/28 hover:text-white/60 text-xs transition-colors">
                <GithubIcon className="w-3 h-3" />
                afuchat1/sdk
              </a>
            </div>
          </div>
          <p className="text-white/38 text-sm leading-relaxed max-w-xl">
            Official TypeScript SDK with two primitives: <span className="text-white/60 font-medium">AfuBot</span> for live web search and{' '}
            <span className="text-white/60 font-medium">Chat</span> for AI completions. They are designed to work together.
            It supports Node.js 18+, browsers, edge runtimes, and Bun. Keep API keys out of browser code, and use the package documentation for current access and configuration details.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8 lg:gap-10">

          {/* left panel */}
          <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="flex flex-col gap-7">

            <div>
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-semibold mb-2">Install</p>
              <Code lang="bash" code="npm i @afuchat1/engagera" />
            </div>

            <div>
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-semibold mb-3">Examples</p>
              <div className="flex flex-col">
                {TABS.map(t => (
                  <button key={t.id} onClick={() => setTab(t.id)}
                    className={`flex items-center gap-2.5 py-2.5 border-l-2 pl-3.5 text-[13px] font-medium transition-all text-left ${
                      tab === t.id ? 'border-amber-400 text-white' : 'border-transparent text-white/30 hover:text-white/55 hover:border-white/15'
                    }`}>
                    <t.icon className="w-3.5 h-3.5 shrink-0" />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-semibold mb-2">Package</p>
              <div className="text-[12px] space-y-1">
                <div className="flex items-center gap-2">
                  <NpmIcon className="h-2.5 w-auto opacity-60" />
                  <span className="text-white/35 font-mono">
                    {npmVersion ? `v${npmVersion}` : '…'}
                  </span>
                </div>
                <p className="text-white/25">MIT License · TypeScript</p>
                <p className="text-white/25">Typed package · Node.js 18+, browsers, edge runtimes, and Bun</p>
              </div>
            </div>
          </motion.div>

          {/* Right side: code */}
          <motion.div key={tab} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}>
            <Code code={CODE[tab]} lang="typescript" />
          </motion.div>
        </div>

        {/* API quick reference for developers */}
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {[
            { ns: 'client.afubot.search(query)', ret: 'Promise<{ answer, searchQuery, sources[] }>',
              note: 'Searches live pages and returns a synthesized answer plus source URLs, titles, images, and snippets.' },
            { ns: 'client.chat.create({ messages })', ret: 'Promise<{ content, sources[] }>',
              note: 'Non-streaming completion. Add useAfuBot: true when the request should also use live web crawling.' },
            { ns: 'client.chat.stream({ messages })', ret: 'AsyncIterable<{ type, text, sources }>',
              note: 'Streams text, sources, done, and error events. See the package README for event fields and typed response details.' },
          ].map(r => (
            <div key={r.ns}>
              <p className="text-white/60 font-mono text-[11px] mb-1">{r.ns}</p>
              <p className="text-amber-400/70 font-mono text-[10px] mb-2">{r.ret}</p>
              <p className="text-white/30 text-[12px] leading-relaxed">{r.note}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          ECOSYSTEM
      ══════════════════════════════════════ */}
      <section className="max-container container-pad pb-14 sm:pb-16">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-xl font-bold text-white tracking-tight mb-7">Works even better together.</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4">
            {others.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link href={p.path} className="flex items-center gap-2.5 group">
                  <img src={p.icon3d} alt={p.name} className="w-8 h-8 object-contain shrink-0" loading="lazy" />
                  <span className="text-[13px] text-white/38 group-hover:text-white transition-colors">{p.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <PageFooter />
    </div>
  );
}
