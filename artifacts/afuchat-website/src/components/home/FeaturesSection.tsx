'use client';
import { illSecSecurity } from '@/data/illustrations';
import { motion } from 'framer-motion';
import { Package, MessageCircle, BrainCircuit, Cloud, Newspaper, Code2 } from 'lucide-react';

const features = [
  { icon: Package, label: 'Distinct products', desc: 'AfuChat Technologies builds independent products for different needs.' },
  { icon: MessageCircle, label: 'Communication and community', desc: 'AfuChat brings messaging, social sharing, groups, and voice calls together.' },
  { icon: BrainCircuit, label: 'AI for chat and research', desc: 'Engagera combines AI chat with live web search, image generation, and code execution.' },
  { icon: Cloud, label: 'Files across devices', desc: 'AfuCloud helps people store and access files across their devices.' },
  { icon: Newspaper, label: 'More ways to explore', desc: 'The product portfolio also includes news, video, shopping, and publishing.' },
  { icon: Code2, label: 'Developer resources', desc: 'Engagera’s TypeScript SDK is published, with other developer pages labeled by status.' },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="max-container container-pad">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl sm:text-4xl font-bold text-white mb-5 tracking-tight leading-tight"
            >
              Products with clear purposes.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/50 text-base leading-relaxed mb-10 max-w-md"
            >
              We build focused digital tools across communication, AI, storage, media, commerce, and publishing. Each product has its own role and current capabilities.
            </motion.p>

            {/* Flat grid without cards or borders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-teal-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <f.icon className="w-4.5 h-4.5 text-teal-400" />
                  </div>
                  <div>
                    <p className="text-white/85 font-semibold text-sm mb-1">{f.label}</p>
                    <p className="text-white/40 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex justify-center lg:justify-end mt-4 lg:mt-0"
          >
            <img src={illSecSecurity} alt="Illustration for AfuChat digital products" className="w-full max-w-sm drop-shadow-2xl" loading="lazy" decoding="async" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
