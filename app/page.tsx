'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AboutVideo from './AboutVideo';
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
  Network,
  Target,
  Users,
  Workflow,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const brandLogos = [
  { name: 'Google', logo: '/logos/google-ar21.svg' },
  { name: 'NVIDIA', logo: '/logos/nvidia-ar21.svg' },
  { name: 'Oracle', logo: '/logos/oracle-ar21.svg' },
  { name: 'Meta', logo: '/logos/meta-ar21.svg' },
  { name: 'Amazon', logo: '/logos/amazon-ar21.svg' },
];

const experience = [
  {
    role: 'CTO',
    company: 'Typin',
    period: 'Current',
    type: 'AI automation company',
    copy: 'Leading Typin as CTO and building AI-powered automation systems for businesses: agentic workflows, WhatsApp bots, AI assistants, CRM automation, and enterprise integrations.',
    achievements: [
      'Own the full technical roadmap, AI architecture, and cloud infrastructure end to end',
      'Architected production multi-agent systems that run real business operations, not demos',
      'Shipped WhatsApp automation and AI assistants deployed for live customers',
      'Designed CRM and workflow automation that removes hours of manual operational work',
    ],
    highlights: ['Multi-agent systems', 'WhatsApp automation', 'AI assistants', 'CRM workflows', 'LLM applications', 'Enterprise integrations'],
  },
  {
    role: 'Lead Engineer',
    company: 'Turing',
    period: 'Current',
    type: 'Global AI delivery',
    copy: 'Leading large-scale AI programs across Agentic AI, RLHF, SFT, model evaluations, benchmarking, AI safety, structured outputs, and human-in-the-loop systems.',
    achievements: [
      'Led 100+ engineers on AI quality, evaluation, and model-safety programs',
      'Scaled and managed AI delivery programs of 280+ engineers',
      'Delivered Agentic AI, RLHF, SFT, and benchmarking work for global technology leaders',
      'Built human-in-the-loop and structured-output pipelines for frontier model training',
    ],
    highlights: ['Agentic AI', 'RLHF & SFT', 'Model evaluations', 'Benchmarking', 'AI safety', 'NVIDIA · Oracle · Meta · Amazon · Google'],
    featured: true,
  },
  {
    role: 'Engineering Journey',
    company: 'Arbisoft and product engineering roles',
    period: 'Earlier foundation',
    type: 'Full-stack software engineering',
    copy: 'Built the engineering foundation across fintech platforms, marketplaces, cloud infrastructure, large-scale web applications, consumer platforms, and enterprise software.',
    achievements: [
      'Shipped full-stack products across fintech, marketplaces, and enterprise platforms',
      'Built and operated cloud infrastructure for high-traffic web applications',
      'Owned features end to end, from system design and architecture to production deployment',
      'Established the engineering discipline that underpins my AI and leadership work today',
    ],
    highlights: ['Full-stack systems', 'Fintech & marketplaces', 'Cloud infrastructure', 'Production software', 'System design'],
  },
];

const services = [
  {
    icon: Network,
    eyebrow: 'Agentic AI',
    title: 'Multi-agent systems for real business operations',
    copy: 'I design AI systems that coordinate tools, workflows, decisions, and people instead of stopping at a chatbot demo.',
  },
  {
    icon: Workflow,
    eyebrow: 'Automation',
    title: 'WhatsApp, CRM, and workflow automation',
    copy: 'Conversation flows, lead routing, follow-ups, bookings, and operational automations built to improve speed and consistency.',
  },
  {
    icon: BrainCircuit,
    eyebrow: 'AI delivery',
    title: 'AI evaluations, RLHF, SFT, and model quality',
    copy: 'Large-scale programs for model evaluation, benchmarking, human-in-the-loop systems, data quality, and agent testing.',
  },
  {
    icon: Code2,
    eyebrow: 'Software development',
    title: 'Custom web & mobile product development',
    copy: 'Full-stack web apps, mobile apps, and custom software built end to end — from product architecture and APIs to shipped, production-ready releases.',
  },
];

const skillGroups = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { label: 'Frameworks', items: ['Django', 'Flask', 'FastAPI', 'Node.js', 'React', 'Next.js', 'React Native'] },
  { label: 'AI / ML', items: ['LLM applications', 'Agentic frameworks', 'RAG', 'OpenAI & Anthropic APIs'] },
  { label: 'Data & infra', items: ['PostgreSQL', 'REST APIs', 'Docker', 'AWS', 'HTML & CSS'] },
];

const education = [
  {
    school: 'University Of Central Punjab',
    focus: 'Computer Science & software engineering',
    detail: 'The technical base behind my work in full-stack product engineering, cloud systems, AI automation, and engineering leadership.',
  },
];

const educationFocus = [
  {
    icon: Cpu,
    title: 'Computer Science',
    copy: 'Strong fundamentals in data structures, algorithms, and systems design.',
  },
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    copy: 'Agentic systems, LLM applications, and applied AI built for production.',
  },
  {
    icon: Network,
    title: 'Machine Learning',
    copy: 'Model training, evaluations, benchmarking, and RLHF / SFT workflows.',
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    copy: 'Full-stack development and scalable, maintainable system architecture.',
  },
];

const hobbies = [
  {
    icon: BookOpen,
    title: 'AI research and systems thinking',
    copy: 'Following new AI capabilities and turning them into practical, production-ready systems.',
  },
  {
    icon: Users,
    title: 'Mentoring engineers',
    copy: 'Helping teams improve quality, ownership, delivery discipline, and the way they reason about complex systems.',
  },
  {
    icon: Target,
    title: 'Product and business strategy',
    copy: 'Connecting engineering decisions to business outcomes, revenue impact, and user experience.',
  },
];

const capabilities = [
  'Agentic AI architecture',
  'Multi-agent orchestration',
  'LLM applications',
  'AI evaluations and benchmarking',
  'RLHF and SFT programs',
  'WhatsApp automation',
  'CRM workflow automation',
  'Enterprise integrations',
  'Product engineering leadership',
  'SaaS and custom software development',
];

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <nav className="nav">
          <a href="#overview" className="brand" aria-label="Uraiz Ali home">
            <span className="brand-photo">
              <Image src="/uraiz-profile.png" alt="Uraiz Ali" width={40} height={40} />
            </span>
            <span className="brand-name">
              Uraiz Ali
              <em>AI Systems Architect</em>
            </span>
          </a>
          <div className="nav-tabs" aria-label="Portfolio sections">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
            <a href="#education">Education</a>
            <Link href="/contact">Contact</Link>
          </div>
          <a className="nav-cta" href="https://www.linkedin.com/in/uraizali/" target="_blank" rel="noreferrer">
            <Linkedin size={15} /> Connect
          </a>
        </nav>
      </header>

      <section id="overview" className="hero">
        <div className="hero-aurora" aria-hidden="true" />
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={stagger}>
          <motion.div className="hero-head" variants={fadeUp}>
            <div className="hero-head-text">
              <div className="hero-badge">
                <span className="pulse-dot" aria-hidden="true" />
                CTO at Typin · Lead Engineer at Turing
              </div>
              <h1>
                I build AI systems that businesses <span className="accent">actually rely on.</span>
              </h1>
            </div>
            <div className="hero-avatar">
              <span className="hero-avatar-ring" aria-hidden="true" />
              <Image src="/uraiz-profile.png" alt="Uraiz Ali" width={560} height={560} priority />
            </div>
          </motion.div>
          <motion.div className="hero-foot" variants={fadeUp}>
            <div className="hero-foot-main">
              <p className="hero-lede">
                I&apos;m Uraiz Ali, an AI Systems Architect focused on transforming advanced AI technologies into
                scalable, production-ready solutions. My expertise includes agentic AI workflows, AI model evaluation,
                RLHF and SFT, WhatsApp and CRM automation, enterprise integrations, and end-to-end web application
                product engineering.
              </p>
              <div className="hero-actions">
                <Link className="button primary" href="/contact">Get in touch <ArrowUpRight size={16} /></Link>
                <a className="button ghost" href="#about">Watch intro</a>
              </div>
            </div>
            <div className="hero-stats" aria-label="Key highlights">
              <div><strong>100+</strong><span>AI engineers led</span></div>
              <div><strong>280+</strong><span>engineer program scale</span></div>
              <div><strong>5+</strong><span>global AI initiatives</span></div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="trust-band" aria-label="Turing enterprise clients I work with as Lead Engineer">
        <div className="trust-intro">
          <span className="trust-eyebrow"><span className="pulse-dot" aria-hidden="true" /> LEAD ENGINEER · TURING</span>
          <p>As Lead Engineer at <strong>Turing</strong>, I deliver large-scale AI programs for its global enterprise clients</p>
        </div>
        <div className="logo-slider">
          <div className="logo-track">
            {[...brandLogos, ...brandLogos].map((company, index) => (
              <span className="logo-pill" key={`${company.name}-${index}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="brand-logo-img" src={company.logo} alt={`${company.name} logo`} loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-pad about-section">
        <motion.div className="section-heading" initial={false} whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
          <motion.p className="mono" variants={fadeUp}>ABOUT ME</motion.p>
          <motion.h2 variants={fadeUp}>A short introduction, in my own words.</motion.h2>
          <motion.p className="section-copy" variants={fadeUp}>
            Get to know who I am, how I think about AI systems, and the kind of work I love to build.
          </motion.p>
        </motion.div>

        <motion.div
          className="about-video"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <AboutVideo />
        </motion.div>
      </section>

      <section id="experience" className="section-pad journey-section">
        <motion.div className="section-heading wide" initial={false} whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
          <motion.p className="mono" variants={fadeUp}>EXPERIENCE</motion.p>
          <motion.h2 variants={fadeUp}>A journey from product engineering to high-scale AI leadership.</motion.h2>
        </motion.div>
        <div className="journey-list">
          {experience.map((item, index) => (
            <motion.article className={`journey-card ${item.featured ? 'featured' : ''}`} key={item.company} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <div className="journey-number">0{index + 1}</div>
              <div className="journey-content">
                <div className="journey-meta">
                  <span>{item.period}</span>
                  <span>{item.type}</span>
                </div>
                <h3>{item.role} · {item.company}</h3>
                <p>{item.copy}</p>
                <ul className="journey-points">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}><CheckCircle2 size={17} /> <span>{achievement}</span></li>
                  ))}
                </ul>
                <div className="mini-tags">
                  {item.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="work" className="section-pad split-section">
        <motion.div className="section-heading" initial={false} whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}>
          <motion.p className="mono" variants={fadeUp}>WHAT I BUILD</motion.p>
          <motion.h2 variants={fadeUp}>AI systems for companies that need reliable automation, not demos.</motion.h2>
        </motion.div>
        <div className="service-grid">
          {services.map((service) => (
            <motion.article className="service-card" key={service.title} initial={false} whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp}>
              <service.icon size={22} />
              <p className="eyebrow">{service.eyebrow}</p>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
            </motion.article>
          ))}
        </div>

        <motion.div className="skills-block" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
          <motion.div className="skills-head" variants={fadeUp}>
            <p className="mono">TECH STACK</p>
            <h3>The languages, frameworks, and tools I build with</h3>
          </motion.div>
          <motion.div className="skills-list" variants={fadeUp}>
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.label}>
                <span className="skill-row-label">{group.label}</span>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section id="education" className="section-pad education-section">
        <motion.div className="education-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
          <div className="education-intro">
            <p className="mono">EDUCATION</p>
            <h2>Built on a strong computer science, AI, and machine learning foundation.</h2>
            <p className="education-lede">
              My academic background gave me deep roots in computer science and engineering &mdash; the foundation I now
              build on every day across artificial intelligence, machine learning projects, and production systems.
            </p>
            {education.map((item) => (
              <div className="education-degree" key={item.school}>
                <span className="education-degree-icon"><GraduationCap size={24} /></span>
                <div>
                  <h3>{item.school}</h3>
                  <p className="education-focus">{item.focus}</p>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="education-areas">
            <span className="education-areas-label">AREAS OF PROFICIENCY</span>
            <div className="education-area-grid">
              {educationFocus.map((area) => (
                <div className="education-area" key={area.title}>
                  <span className="education-area-icon"><area.icon size={20} /></span>
                  <strong>{area.title}</strong>
                  <p>{area.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="systems" className="section-pad process-section">
        <div className="panel">
          <motion.div className="panel-head" initial={false} whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p className="mono" variants={fadeUp}>OPERATING STYLE</motion.p>
            <motion.h2 variants={fadeUp}>Strong engineering principles. Practical AI implementation. Measurable business value.</motion.h2>
            <motion.p className="panel-copy" variants={fadeUp}>
              I focus on turning emerging AI capabilities into systems that can be trusted in production: clear architecture, reliable workflows, strong teams, and measurable outcomes.
            </motion.p>
          </motion.div>
          <div className="capability-grid">
            {capabilities.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>

      <section id="hobbies" className="section-pad hobbies-section">
        <motion.div className="panel" initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
          <div className="panel-head">
            <p className="mono">HOBBIES & INTERESTS</p>
            <h2>The things that keep my work sharp.</h2>
            <p className="panel-copy">
              A few interests outside of building systems that keep me curious, sharp, and grounded.
            </p>
          </div>
          <div className="hobby-grid">
            {hobbies.map((item) => (
              <article className="hobby-card" key={item.title}>
                <item.icon size={22} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-pad proof-section">
        <motion.div className="panel" initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
          <div className="panel-head">
            <p className="mono">WHY ME</p>
            <h2>Because I understand both the AI model layer and the business operations layer.</h2>
            <p className="panel-copy">
              A rare mix of hands-on engineering depth, large-scale AI delivery, and real product and business judgment.
            </p>
          </div>
          <div className="proof-grid">
            {[
              'CTO at Typin, building AI automation products',
              'Lead Engineer at Turing, leading high-scale AI programs',
              'Experience with global AI initiatives across major technology companies',
              'Hands-on software foundation across fintech, marketplaces, cloud, and enterprise systems',
              'Able to lead teams and still reason deeply about architecture',
              'Focused on production systems, not presentation-only prototypes',
            ].map((item) => (
              <motion.div className="proof-item" key={item} initial={false} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                <CheckCircle2 size={18} /> {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-pad contact-section">
        <motion.div className="contact-card" initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div>
            <p className="mono">CONTACT</p>
            <h2>Let&apos;s build AI systems that are useful in the real world.</h2>
            <p>Reach out if you want to discuss Agentic AI, LLM applications, AI evaluations, enterprise automation, WhatsApp systems, or product engineering.</p>
          </div>
          <div className="contact-actions">
            <Link className="button primary" href="/contact"><Mail size={16} /> Contact page</Link>
            <a className="button secondary" href="https://wa.me/13025606168" target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
            <a className="button secondary" href="https://www.linkedin.com/in/uraizali/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
          </div>
        </motion.div>
      </section>

      <footer className="site-footer">
        <p className="footer-name">Uraiz Ali</p>
        <div className="footer-contact">
          <a href="mailto:uraizali@typin.co"><Mail size={16} /> uraizali@typin.co</a>
          <a href="https://wa.me/13025606168" target="_blank" rel="noreferrer"><MessageCircle size={16} /> +1 302 560 6168</a>
          <a href="https://wa.me/923104131563" target="_blank" rel="noreferrer"><MessageCircle size={16} /> +92 310 4131563</a>
          <a href="https://www.linkedin.com/in/uraizali/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
        <div className="footer-base">
          <span>© 2026 Uraiz Ali</span>
          <span>AI Systems Architect</span>
        </div>
      </footer>
    </main>
  );
}
