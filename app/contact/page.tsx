import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Linkedin, Mail, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <main>
      <header className="nav-shell">
        <nav className="nav">
          <Link href="/" className="brand" aria-label="Back to Uraiz Ali portfolio">
            <span className="brand-photo">
              <Image src="/uraiz-profile.png" alt="Uraiz Ali" width={40} height={40} />
            </span>
            <span>Uraiz Ali</span>
          </Link>
          <div className="nav-tabs" aria-label="Portfolio sections">
            <Link href="/#overview">Overview</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#education">Education</Link>
            <Link href="/#hobbies">Hobbies</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <Link className="nav-cta" href="/">
            <ArrowLeft size={14} /> Home
          </Link>
        </nav>
      </header>

      <section className="contact-page">
        <div className="contact-hero">
          <p className="mono">CONTACT</p>
          <h1>Let&apos;s talk about AI systems that create business value.</h1>
          <p>
            Reach out for Agentic AI, multi-agent systems, WhatsApp automation, enterprise AI workflows, AI evaluations, or product engineering leadership.
          </p>
          <div className="contact-note">
            Best fit: teams that need production-ready AI systems, automation strategy, or engineering leadership for complex AI delivery.
          </div>
        </div>

        <aside className="contact-panel">
          <a className="contact-row" href="mailto:uraizali@typin.co">
            <Mail size={22} />
            <span>
              <strong>Email</strong>
              <span>uraizali@typin.co</span>
            </span>
          </a>
          <a className="contact-row" href="https://wa.me/13025606168" target="_blank" rel="noreferrer">
            <MessageCircle size={22} />
            <span>
              <strong>WhatsApp</strong>
              <span>+1 302 560 6168</span>
            </span>
          </a>
          <a className="contact-row" href="https://wa.me/923104131563" target="_blank" rel="noreferrer">
            <MessageCircle size={22} />
            <span>
              <strong>WhatsApp</strong>
              <span>+92 310 4131563</span>
            </span>
          </a>
          <a className="contact-row" href="https://www.linkedin.com/in/uraizali/" target="_blank" rel="noreferrer">
            <Linkedin size={22} />
            <span>
              <strong>LinkedIn</strong>
              <span>linkedin.com/in/uraizali</span>
            </span>
          </a>
        </aside>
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
