'use client';
import { motion } from 'framer-motion';
import { Terminal, Book, Code2, Globe, Zap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import DeveloperSection from '@/components/home/DeveloperSection';
import { illSecDeveloper } from '@/data/illustrations';
import Footer from '@/components/layout/Footer';

const resources = [
  { icon: Terminal, label: 'REST architecture', desc: 'Explore planned resource patterns. Production endpoints and schemas are not published yet.', color: '#16C784' },
  { icon: Code2,    label: 'API families',       desc: 'Browse future API categories with clear ownership and availability status.',                  color: '#6C63FF' },
  { icon: Globe,    label: 'Real-time concepts', desc: 'Read about WebSockets and event streams without assuming a live service contract.',             color: '#1F95FF' },
  { icon: Book,     label: 'SDK plans',          desc: 'Review supported language plans. Package names and versions are not confirmed yet.',            color: '#F59E0B' },
  { icon: ShieldCheck, label: 'Security',        desc: 'Plan secure integrations and review future authentication and permission guidance.',             color: '#EF4444' },
  { icon: Zap,      label: 'Webhooks',           desc: 'Understand event delivery concepts. Delivery guarantees are not published yet.',                 color: '#EC4899' },
];

export default function Developers() {
  return (
    <div className="w-full min-h-screen">
      {/* Hero */}
      <div className="max-container container-pad pt-12 pb-10 sm:pt-20 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight leading-tight">
              Build for millions.<br />Ship in hours.
            </h1>
            <p className="text-white/55 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Explore product documentation, API families, integration concepts, and future SDK plans. Availability is clearly labeled throughout the docs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/developers/docs" className="inline-flex items-center justify-center px-7 py-3.5 bg-gradient-to-r from-[#1F7AFF] to-[#6C63FF] text-white font-bold text-sm rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25">
                Read documentation
              </Link>
              <a href="https://github.com/afuchat1/website" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-7 py-3.5 text-white/60 font-medium text-sm border border-white/10 rounded-full hover:text-white transition-colors">
                View on GitHub
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="flex justify-center">
            <img src={illSecDeveloper} alt="AfuChat developer platform" className="w-full max-w-md drop-shadow-2xl" />
          </motion.div>
        </div>
      </div>

      {/* Resources grid */}
      <div className="max-container container-pad py-16 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Everything you need to build.</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {resources.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <r.icon className="w-7 h-7 mb-3" style={{ color: r.color }} />
              <p className="text-white font-semibold text-sm mb-2">{r.label}</p>
              <p className="text-white/40 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <DeveloperSection />
      <Footer />
    </div>
  );
}
