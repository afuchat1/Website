'use client';

import { useState, type FormEvent } from 'react';
import Footer from '@/components/layout/Footer';

const DEPARTMENTS = [
  {
    name: 'Frontend Engineering',
    description: 'Build accessible, responsive interfaces and shared design systems across our products.',
    focus: 'React · Next.js · TypeScript · Accessibility',
    products: 'AfuChat · AfuMail · AfuMall · AfuBlog',
  },
  {
    name: 'Backend Engineering',
    description: 'Develop APIs, data models, identity services, and reliable product integrations.',
    focus: 'APIs · Databases · Identity · Integrations',
    products: 'AfuChat · AfuCloud · AfuMail · Platform services',
  },
  {
    name: 'Mobile Development',
    description: 'Deliver dependable mobile apps and maintain quality across iOS and Android releases.',
    focus: 'Android · iOS · React Native · Flutter',
    products: 'AfuChat · Engagera',
  },
  {
    name: 'AI & Intelligent Search',
    description: 'Improve discovery with search, retrieval, ranking, and carefully evaluated AI features.',
    focus: 'Search · Retrieval · Ranking · AI evaluation',
    products: 'AfuAI · Engagera · AfuNews',
  },
  {
    name: 'Cloud & DevOps',
    description: 'Build reliable delivery pipelines and operate secure, observable infrastructure.',
    focus: 'CI/CD · Cloud infrastructure · Monitoring · Reliability',
    products: 'AfuCloud · Shared platform',
  },
  {
    name: 'Product Design (UI/UX)',
    description: 'Turn user needs into clear journeys, usable interfaces, and tested prototypes.',
    focus: 'Research · Interaction design · Prototyping · Design systems',
    products: 'All ATL Uganda products',
  },
  {
    name: 'Quality & Application Security',
    description: 'Improve release confidence through systematic testing and secure engineering.',
    focus: 'Automation · QA · Threat review · Accessibility',
    products: 'All ATL Uganda products',
  },
  {
    name: 'Technical Leadership & Architecture',
    description: 'Guide system design, engineering standards, technical planning, and mentoring.',
    focus: 'System design · Reviews · Standards · Mentoring',
    products: 'Engineering across products',
  },
  {
    name: 'Product, Data & Growth',
    description: 'Use product strategy and evidence to prioritize work and improve adoption.',
    focus: 'Discovery · Analytics · Documentation · Adoption',
    products: 'All ATL Uganda products',
  },
];

const PRODUCTS = [
  'AfuChat',
  'AfuMail',
  'AfuAI / Engagera',
  'AfuCloud',
  'AfuMovies',
  'AfuMall',
  'AfuNews',
  'AfuBlog',
  'Shared platform / multiple products',
];

const CONTRIBUTION_PATHS = [
  'Developer',
  'Technical Lead',
  'Potential Co Founder',
  'Contributor / Mentor',
];

const AVAILABILITY_OPTIONS = [
  'Part time',
  'Full time',
  'Flexible / project based',
  'Mentoring / occasional',
];

const SKILLS = [
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'Python', icon: 'python' },
  { name: 'Java', icon: 'java' },
  { name: 'Kotlin', icon: 'kotlin' },
  { name: 'Swift', icon: 'swift' },
  { name: 'Android', icon: 'android' },
  { name: 'Apple / iOS', icon: 'apple' },
  { name: 'React Native', icon: 'react' },
  { name: 'Flutter', icon: 'flutter' },
  { name: 'Dart', icon: 'dart' },
  { name: 'Go', icon: 'go' },
  { name: 'Rust', icon: 'rust' },
  { name: 'PHP', icon: 'php' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Redis', icon: 'redis' },
  { name: 'GraphQL', icon: 'graphql' },
  { name: 'Cloudflare', icon: 'cloudflare' },
  { name: 'Vercel', icon: 'vercel' },
  { name: 'AWS', icon: 'amazonaws' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'Linux', icon: 'linux' },
  { name: 'Figma', icon: 'figma' },
  { name: 'Firebase', icon: 'firebase' },
  { name: 'OpenAI / AI', icon: 'openai' },
];

const fieldClass =
  'w-full rounded-xl bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-[#1F95FF]/70';
const labelClass = 'mb-2 block text-sm font-medium text-white/80';

export default function Careers() {
  const [department, setDepartment] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  function toggleSkill(skill: string) {
    setSelectedSkills((current) =>
      current.includes(skill)
        ? current.filter((item) => item !== skill)
        : [...current, skill],
    );
  }

  function prepareApplicationEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fullName = String(form.get('fullName') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const preferredProduct = String(form.get('preferredProduct') ?? '').trim();
    const contribution = String(form.get('contribution') ?? '').trim();
    const availability = String(form.get('availability') ?? '').trim();
    const portfolio = String(form.get('portfolio') ?? '').trim();
    const additionalExperience = String(form.get('additionalExperience') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();

    const body = [
      'ATL Uganda contributor introduction',
      '',
      `Full name: ${fullName}`,
      `Email address: ${email}`,
      `Department: ${department}`,
      `Product/team of interest: ${preferredProduct || 'Not specified'}`,
      `Preferred contribution: ${contribution}`,
      `Availability: ${availability}`,
      `GitHub or portfolio: ${portfolio || 'Not provided'}`,
      `Skills and technologies: ${selectedSkills.join(', ') || 'Not specified'}`,
      `Additional skills, experience, or projects: ${additionalExperience || 'Not provided'}`,
      '',
      'How I would contribute:',
      message,
    ].join('\n');

    const subject = `Contributor introduction: ${fullName}`;
    window.location.href = `mailto:hello@afuchat.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="min-h-screen text-white">
      <section className="max-container container-pad pb-14 pt-12 sm:pb-20 sm:pt-20">
        <h1 className="mb-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Build products. Shape the company. Grow together.
        </h1>
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-white/60 sm:text-lg">
          We welcome engineers, designers, and builders with a product mindset who want to contribute to our growing digital product ecosystem. Explore a department, choose the products that interest you, and tell us what you can build.
        </p>
        <div className="mb-8 flex flex-wrap gap-3">
          <a
            href="#apply"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1F95FF] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1785E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Introduce yourself
          </a>
          <a
            href="#departments"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Explore departments
          </a>
        </div>
        <p className="max-w-3xl text-xs leading-relaxed text-white/40">
          This is an early stage venture opportunity, not a conventional salaried job. Salary is not guaranteed. Equity is not automatic and would only be considered under separately discussed and documented terms.
        </p>
      </section>

      <section className="max-container container-pad py-12 sm:py-16">
        <h2 className="mb-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          A chance to help build from the ground up.
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-white/55">
          AfuChat Technologies Limited is developing a portfolio of independent digital products. We are looking for people who want to contribute meaningfully, collaborate openly, and help make long term technical and product decisions. Depending on fit and mutual agreement, applicants may discuss developer, contributor, technical lead, or potential founder paths.
        </p>
      </section>

      <section id="departments" className="max-container container-pad py-12 sm:py-16">
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Find your department.</h2>
        <p className="mb-10 max-w-3xl text-sm leading-relaxed text-white/50">
          Choose the area closest to your skills. These are contribution areas, not a promise that every role is currently staffed or formally open.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((item) => (
            <article key={item.name} className="flex flex-col rounded-2xl bg-white/[0.045] p-6">
              <h3 className="mb-3 text-lg font-semibold text-white">{item.name}</h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-white/55">{item.description}</p>
              <p className="mb-2 text-xs leading-relaxed text-white/75">{item.focus}</p>
              <p className="mb-5 text-xs leading-relaxed text-white/40">{item.products}</p>
              <a
                href="#apply"
                onClick={() => setDepartment(item.name)}
                className="inline-flex min-h-10 w-fit items-center rounded-full bg-white/10 px-4 text-xs font-semibold text-white/85 transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Select department
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="max-container container-pad py-12 sm:py-16">
        <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">A clear conversation, before any commitment.</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          <li>
            <p className="mb-2 text-sm font-semibold text-white">01 · We review your introduction</p>
            <p className="text-sm leading-relaxed text-white/50">We look at your experience, preferred department, and the products you would like to work on.</p>
          </li>
          <li>
            <p className="mb-2 text-sm font-semibold text-white">02 · We discuss fit and availability</p>
            <p className="text-sm leading-relaxed text-white/50">We talk through possible contribution paths, expectations, and time commitment.</p>
          </li>
          <li>
            <p className="mb-2 text-sm font-semibold text-white">03 · Terms are documented</p>
            <p className="text-sm leading-relaxed text-white/50">Any role, compensation, or equity terms are discussed separately and documented before commitment.</p>
          </li>
        </ol>
      </section>

      <section id="apply" className="max-container container-pad py-12 sm:py-16">
        <div className="mb-9 max-w-3xl">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Tell us what you can build.</h2>
          <p className="text-sm leading-relaxed text-white/55">
            Share your skills, work samples, and the contribution you are interested in. Your email app will open with a prepared message addressed to hello@afuchat.com so you can review and send it.
          </p>
        </div>

        <form onSubmit={prepareApplicationEmail} className="max-w-3xl space-y-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="fullName">Full name</label>
              <input className={fieldClass} id="fullName" name="fullName" autoComplete="name" required />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">Email address</label>
              <input className={fieldClass} id="email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="department">Department</label>
              <select
                className={fieldClass}
                id="department"
                name="department"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                required
              >
                <option value="" className="bg-[#071126]">Choose a department</option>
                {DEPARTMENTS.map((item) => (
                  <option key={item.name} value={item.name} className="bg-[#071126]">{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="preferredProduct">Product or team of interest</label>
              <select className={fieldClass} id="preferredProduct" name="preferredProduct">
                <option value="" className="bg-[#071126]">Choose a product (optional)</option>
                {PRODUCTS.map((product) => (
                  <option key={product} value={product} className="bg-[#071126]">{product}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="contribution">Preferred contribution</label>
              <select className={fieldClass} id="contribution" name="contribution" required defaultValue="">
                <option value="" className="bg-[#071126]">Choose a path</option>
                {CONTRIBUTION_PATHS.map((path) => (
                  <option key={path} value={path} className="bg-[#071126]">{path}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="availability">Availability</label>
              <select className={fieldClass} id="availability" name="availability" required defaultValue="">
                <option value="" className="bg-[#071126]">Choose your availability</option>
                {AVAILABILITY_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#071126]">{option}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="portfolio">GitHub or portfolio link</label>
            <input
              className={fieldClass}
              id="portfolio"
              name="portfolio"
              type="url"
              placeholder="https://"
              autoComplete="url"
            />
          </div>

          <details id="skills" open className="scroll-mt-24 rounded-2xl bg-white/[0.035] p-5">
            <summary className="cursor-pointer text-sm font-medium text-white/80">
              Skills and technologies (optional), select any
            </summary>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SKILLS.map((skill, index) => (
                <label key={skill.name} htmlFor={`skill-${index}`} className="flex items-center gap-2 text-xs text-white/65">
                  <input
                    id={`skill-${index}`}
                    type="checkbox"
                    checked={selectedSkills.includes(skill.name)}
                    onChange={() => toggleSkill(skill.name)}
                    className="h-4 w-4 accent-[#1F95FF]"
                  />
                  <img
                    src={`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${skill.icon}.svg`}
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={16}
                    className="h-4 w-4 shrink-0 object-contain opacity-80"
                    style={{ filter: 'brightness(0) invert(1)' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{skill.name}</span>
                </label>
              ))}
            </div>
          </details>

          <div>
            <label className={labelClass} htmlFor="additionalExperience">Additional skills, experience, or projects</label>
            <textarea
              className={`${fieldClass} min-h-24 resize-y`}
              id="additionalExperience"
              name="additionalExperience"
              placeholder="Share relevant experience or project links."
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="message">How would you contribute?</label>
            <textarea
              className={`${fieldClass} min-h-36 resize-y`}
              id="message"
              name="message"
              placeholder="Tell us what you would like to build or improve."
              required
            />
          </div>

          <label className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-[#1F95FF]"
            />
            <span>I agree to share these details with AfuChat Technologies Limited to review this expression of interest.</span>
          </label>

          <p className="text-xs leading-relaxed text-white/40">
            Do not include passwords, private keys, identity documents, or other sensitive information. This page does not send your details to a server; your email app opens so you can review and send the message yourself.
          </p>

          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1F95FF] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#1785E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Prepare application email
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
}
