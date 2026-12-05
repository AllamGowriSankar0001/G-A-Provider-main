import KeycapOrb from './components/KeycapOrb';
import { useEffect, useId, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  ChevronRight,
  CircleCheck,
  Code2,
  ExternalLink,
  Globe2,
  Layers3,
  Menu,
  MessageSquareText,
  Network,
  PanelsTopLeft,
  Pause,
  Phone,
  Play,
  Plus,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import {
  siExpress,
  siJavascript,
  siMongodb,
  siNodedotjs,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siWhatsapp,
} from 'simple-icons';

const products = [
  {
    number: '01',
    name: 'G&A WhatsApp API',
    label: 'Business messaging',
    icon: MessageSquareText,
    description:
      "A business messaging platform powered by Meta's official WhatsApp Cloud API. Manage business messaging, templates, campaigns, delivery tracking and API integrations from one platform.",
    features: [
      'WhatsApp Cloud API Integration',
      'Message Template Management',
      'Bulk Campaign Management',
      'Delivery Status Tracking',
      'API & Webhook Integration',
    ],
    url: import.meta.env.VITE_WHATSAPP_API_URL || 'https://g-awhatappapi.vercel.app/',
    action: 'Explore Product',
    color: 'mint',
  },
  {
    number: '02',
    name: 'Testing Automation Platform',
    label: 'Quality engineering',
    icon: ShieldCheck,
    description:
      'A platform designed to simplify software testing through automated test execution, test management and intelligent reporting.',
    features: [
      'Automated Test Execution',
      'Test Case Management',
      'Test Reports and Analytics',
      'API Testing',
      'AI-Assisted Testing · planned',
    ],
    action: 'Coming Soon',
    color: 'blue',
  },
  {
    number: '03',
    name: 'AI Voice Agents',
    label: 'Conversational AI',
    icon: Bot,
    description:
      'Intelligent voice solutions that help businesses automate conversations, improve customer engagement and manage repetitive communication workflows.',
    features: [
      'AI-Powered Voice Conversations',
      'Customer Support Automation',
      'Appointment Management',
      'Lead Qualification',
      'Automated Reminders',
    ],
    action: 'Coming Soon',
    color: 'violet',
  },
  {
    number: '04',
    name: 'SkillArena',
    label: 'Learning & community',
    icon: Code2,
    description:
      'An interactive learning and developer community platform where users can learn, practice coding, participate in challenges and connect with other developers.',
    features: [
      'Online Learning',
      'Coding Challenges',
      'Quizzes and Assessments',
      'Developer Community',
      'Real-Time Coding Battles',
    ],
    url: import.meta.env.VITE_SKILLARENA_URL || '',
    action: import.meta.env.VITE_SKILLARENA_URL ? 'Explore Platform' : 'Coming Soon',
    color: 'amber',
  },
];

const services = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Modern, responsive and scalable websites for businesses, startups and individuals.',
    details: 'From first impression to conversion, we build web experiences around your audience, content and goals.',
    features: ['Business websites', 'Landing pages', 'Responsive UI', 'Scalable builds'],
  },
  {
    number: '02',
    title: 'App Development',
    description: 'Android, iOS and cross-platform mobile application development.',
    details: 'We create mobile experiences shaped around your users and workflows, with a focus on clarity and ease of use.',
    features: ['Android apps', 'iOS apps', 'Cross-platform builds', 'Mobile UI'],
  },
  {
    number: '03',
    title: 'Software Testing',
    description: 'Manual testing, API testing, functional testing and automation testing.',
    details: 'Structured quality checks help identify issues across important user flows before they reach your customers.',
    features: ['Functional testing', 'API testing', 'Manual QA', 'Test automation'],
  },
  {
    number: '04',
    title: 'Academic Projects & Technical Guidance',
    description: 'Academic project development support, technical mentoring, implementation assistance and documentation guidance.',
    details: 'Practical guidance helps learners plan, build and explain their projects while understanding the technical choices involved.',
    features: ['Project planning', 'Technical mentoring', 'Implementation guidance', 'Documentation support'],
  },
];

const principles = [
  {
    icon: Layers3,
    title: 'Product-Focused Approach',
    description: 'We think beyond a feature list to build software that solves a clear, real-world problem.',
  },
  {
    icon: Sparkles,
    title: 'Modern Technologies',
    description: 'We make thoughtful use of current tools and platforms to create maintainable solutions.',
  },
  {
    icon: Zap,
    title: 'Practical Solutions',
    description: 'Our work is grounded in your needs, your workflow and the outcomes that matter.',
  },
  {
    icon: Workflow,
    title: 'End-to-End Development Support',
    description: 'From early thinking to testing and delivery, we help move your idea forward.',
  },
];

const technologies = [
  { name: 'React', logo: siReact },
  { name: 'React Native', logo: siReact },
  { name: 'Node.js', logo: siNodedotjs },
  { name: 'Express.js', logo: siExpress },
  { name: 'MongoDB', logo: siMongodb },
  { name: 'JavaScript', logo: siJavascript },
  { name: 'TypeScript', logo: siTypescript },
  { name: 'Python', logo: siPython },
  { name: 'Tailwind CSS', logo: siTailwindcss },
  { name: 'REST APIs', Icon: Braces },
  { name: 'Meta WhatsApp Cloud API', logo: siWhatsapp },
  { name: 'AI Integrations', Icon: Sparkles },
];

const aboutKeys = [
  { icon: 'star', finish: 'cobalt', hotkey: 'a' },
  { icon: 'code', finish: 'ink' },
  { icon: 'braces', finish: 'ash' },
  { icon: 'layers', finish: 'glass' },
  { icon: 'cube', finish: 'cobalt' },
  { icon: 'bolt', finish: 'lime' },
  { icon: 'shield', finish: 'ink' },
  { icon: 'layers', finish: 'glass' },
  { icon: 'gear', finish: 'ash' },
  { label: 'AI', finish: 'cobalt', hotkey: 'i' },
  { icon: 'check', finish: 'lime' },
  { icon: 'cursor', finish: 'ink' },
  { icon: 'search', finish: 'ash' },
  { icon: 'cube', finish: 'glass' },
  { icon: 'terminal', finish: 'ink' },
  { label: 'TZN', finish: 'cobalt' },
];

const navItems = [
  ['Home', '#home'],
  ['Products', '#products'],
  ['Services', '#services'],
  ['About Us', '#about'],
  ['Contact', '#contact'],
];

function Reveal({ children, className = '', delay = 0 }) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const node = document.querySelector(`[data-reveal="${id}"]`);
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      data-reveal={id}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Brand({ compact = false }) {
  return (
    <a className={`brand ${compact ? 'brand-compact' : ''}`} href="#home" aria-label="G&A Providers home">
      <img className="brand-logo" src="/ga-providers-logo.png" alt="" />
    </a>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = event => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="nav-shell">
          <Brand />
          <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="mobile-nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
              Get in Touch <ArrowUpRight size={15} />
            </a>
          </nav>
          <a className="button button-small nav-cta" href="#contact">
            Get in Touch <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
      <button
        className={`nav-backdrop ${menuOpen ? 'is-visible' : ''}`}
        type="button"
        aria-label="Dismiss navigation overlay"
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}

function ProductPreview() {
  return (
    <div className="preview-wrap" aria-label="Illustration of the G&A WhatsApp API messaging dashboard">
      <div className="preview-aura" />
      <div className="preview-float preview-float-top">
        <span className="float-icon"><CircleCheck size={16} /></span>
        <span><strong>Message delivered</strong><small>Just now · WhatsApp Cloud API</small></span>
        <span className="float-check"><Check size={14} /></span>
      </div>
      <div className="dashboard">
        <div className="dashboard-topbar">
          <div className="dashboard-brand"><span className="dashboard-symbol">g</span><strong>G&A <span>Messaging</span></strong></div>
          <div className="dashboard-top-actions">
            <span className="dashboard-status"><i /> Connected</span>
            <span className="dashboard-avatar">GA</span>
          </div>
        </div>
        <div className="dashboard-body">
          <aside className="dashboard-sidebar" aria-hidden="true">
            <span className="sidebar-active"><PanelsTopLeft size={15} /></span>
            <span><MessageSquareText size={15} /></span>
            <span><Send size={15} /></span>
            <span><Layers3 size={15} /></span>
            <span><Workflow size={15} /></span>
          </aside>
          <div className="dashboard-main">
            <div className="dash-heading"><div><small>OVERVIEW</small><h3>Messaging dashboard</h3></div><span className="dash-period">Last 7 days <ChevronRight size={13} /></span></div>
            <div className="metric-grid">
              <div className="metric"><span>Messages sent</span><strong>12,486</strong><small className="metric-up">↗ Delivery activity</small></div>
              <div className="metric"><span>Delivery rate</span><strong>98.6<span>%</span></strong><small className="metric-neutral">Across your messages</small></div>
              <div className="metric"><span>Active templates</span><strong>24</strong><small className="metric-neutral">Ready to use</small></div>
            </div>
            <div className="chart-card">
              <div className="chart-title"><strong>Message activity</strong><span>Delivery overview</span></div>
              <div className="chart-area">
                <div className="chart-y-labels"><span>4k</span><span>3k</span><span>2k</span><span>1k</span></div>
                <div className="chart-plot">
                  <div className="chart-lines"><i /><i /><i /><i /></div>
                  <svg viewBox="0 0 500 105" preserveAspectRatio="none" aria-hidden="true">
                    <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#00d68f" stopOpacity=".23" /><stop offset="100%" stopColor="#00d68f" stopOpacity="0" /></linearGradient></defs>
                    <path d="M0 81 C30 77 37 63 65 67 S100 75 128 55 S161 61 189 48 S224 57 253 43 S289 53 316 38 S350 48 378 29 S414 43 438 19 S470 28 500 8 V105 H0 Z" fill="url(#chartFill)" />
                    <path d="M0 81 C30 77 37 63 65 67 S100 75 128 55 S161 61 189 48 S224 57 253 43 S289 53 316 38 S350 48 378 29 S414 43 438 19 S470 28 500 8" fill="none" stroke="#00d68f" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                </div>
              </div>
            </div>
            <div className="dash-latest"><strong>Recent activity</strong><span><i /> Delivery report received <small>2 min ago</small></span></div>
          </div>
        </div>
      </div>
      <div className="preview-float preview-float-bottom">
        <span className="wa-mini"><MessageSquareText size={16} /></span>
        <span><strong>Official Cloud API</strong><small>Secure business messaging</small></span>
        <ShieldCheck className="float-shield" size={18} />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid-pattern" />
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-inner container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE PRODUCTS <span className="eyebrow-divider">/</span> DIGITAL SOLUTIONS</div>
          <h1>Building digital products.<br />Delivering <span>smarter solutions.</span></h1>
          <p className="hero-description">
            We build powerful software products, AI-driven solutions and digital experiences that help businesses grow, automate operations and achieve more.
          </p>
          <div className="hero-actions">
            <a className="button" href="#products">Explore Our Products <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="#contact">Discuss Your Project <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-trust">
            <span className="trust-line" />
            <span>Software Products</span><i />
            <span>AI Solutions</span><i />
            <span>IT Services</span>
          </div>
        </div>
        <Reveal className="hero-visual">
          <ProductPreview />
        </Reveal>
        <a className="hero-scroll" href="#products"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'is-centered' : ''}`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProductCard({ product, index }) {
  const Icon = product.icon;
  return (
    <Reveal className={`product-card product-${product.color}`} delay={index * 85}>
      <div className="product-card-top">
        <div className="product-icon"><Icon size={20} strokeWidth={1.7} /></div>
        <span className="product-number">{product.number}</span>
      </div>
      <span className="product-label">{product.label}</span>
      <h3>{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <ul className="feature-list">
        {product.features.map(feature => (
          <li key={feature}><Check size={14} strokeWidth={2.2} /><span>{feature}</span></li>
        ))}
      </ul>
      <div className="product-card-footer">
        {product.url ? (
          <a href={product.url} target="_blank" rel="noreferrer">
            {product.action} <ArrowUpRight size={15} />
          </a>
        ) : (
          <span className="coming-soon"><span />{product.action}</span>
        )}
      </div>
    </Reveal>
  );
}

function Products() {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="OUR PRODUCTS"
            title={<>Thoughtful tools.<br /><span>Built for what’s next.</span></>}
            description="Powerful platforms designed to simplify communication, automate workflows and create better digital experiences."
          />
        </Reveal>
        <div className="products-grid">
          {products.map((product, index) => <ProductCard key={product.number} product={product} index={index} />)}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [openService, setOpenService] = useState('01');

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="WHAT WE DO"
            title={<>From first idea<br />to <span>production-ready.</span></>}
            description="From initial ideas to production-ready software, we help individuals, startups and businesses turn their ideas into reality."
          />
        </Reveal>
        <div className="services-list">
          {services.map(({ number, title, description, details, features }) => (
            <article className={`service-row ${openService === number ? 'is-open' : ''}`} key={number}>
              <button
                className="service-row-toggle"
                type="button"
                aria-expanded={openService === number}
                aria-controls={`service-details-${number}`}
                onClick={() => setOpenService(openService === number ? null : number)}
              >
                <span className="service-row-control">
                  <span className="service-row-number">({number})</span>
                  {openService === number ? <X size={18} /> : <Plus size={18} />}
                </span>
                <span className="service-row-title">{title}</span>
              </button>
              <div className="service-row-details" id={`service-details-${number}`} hidden={openService !== number}>
                <div className="service-row-meta">
                  <div className="service-row-meta-block">
                    <span>Service</span>
                    <strong>{title}</strong>
                  </div>
                  <div className="service-row-meta-block">
                    <span>Details</span>
                    <a href="#contact" aria-label={`Discuss ${title}`}>Discuss service <ArrowUpRight size={14} /></a>
                  </div>
                </div>
                <div className="service-row-content">
                  <p>{description}</p>
                  <p>{details}</p>
                  <ul className="service-row-features">
                    {features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Reveal>
          <div className="service-cta">
            <div><span className="service-cta-mark"><Rocket size={18} /></span><strong>Have an idea? Let’s build it together.</strong></div>
            <a className="button button-outline" href="#contact">Start a Project <ArrowRight size={16} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="section why-section" id="why-us">
      <div className="container why-layout">
        <Reveal className="why-intro">
          <span className="section-eyebrow">WHY G&A PROVIDERS</span>
          <h2>Good technology<br />starts with <span>good thinking.</span></h2>
          <p>We bring a considered, hands-on approach to every product and project—keeping the problem, the people and the outcome in focus.</p>
          <a className="text-link" href="#about">A little about us <ArrowRight size={15} /></a>
        </Reveal>
        <div className="principles-grid">
          {principles.map(({ icon: Icon, title, description }, index) => (
            <Reveal className="principle" key={title} delay={index * 70}>
              <span className="principle-icon"><Icon size={18} strokeWidth={1.8} /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technologies() {
  const [isPaused, setIsPaused] = useState(false);

  const renderTechnologySet = (duplicate = false) => (
    <div className="technology-set" role={duplicate ? undefined : 'list'} aria-hidden={duplicate || undefined}>
      {technologies.map(({ name, logo, Icon }) => (
        <div className="technology-item" key={name} role={duplicate ? undefined : 'listitem'}>
          {logo ? (
            <svg
              className="technology-logo"
              viewBox="0 0 24 24"
              fill={logo.hex === '000000' ? '#f5f7f5' : `#${logo.hex}`}
              aria-hidden="true"
            >
              <path d={logo.path} />
            </svg>
          ) : (
            <Icon className="technology-logo technology-logo-generic" aria-hidden="true" />
          )}
          <span>{name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section className="technology-section" aria-labelledby="tech-title">
      <div className="container">
        <Reveal>
          <div className="technology-heading">
            <div><span className="section-eyebrow">TOOLS OF THE TRADE</span><h2 id="tech-title">Built with the <span>right tools.</span></h2></div>
            <p>A considered mix of modern technologies for reliable, adaptable digital products.</p>
          </div>
        </Reveal>
        <div className="technology-marquee" role="region" aria-label="Technologies we work with">
          <div className={`technology-track ${isPaused ? 'is-paused' : ''}`}>
            {renderTechnologySet()}
            {renderTechnologySet(true)}
          </div>
        </div>
        <div className="technology-marquee-controls">
          <button
            className="technology-toggle"
            type="button"
            aria-label={isPaused ? 'Resume technology logo scroll' : 'Pause technology logo scroll'}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-layout">
        <Reveal className="about-visual">
          <KeycapOrb
            keys={aboutKeys}
            rings={9}
            scale={0.68}
            speed={0.55}
            autoRotate
            reflection
            ripple
            height="100%"
            background="transparent"
            glow="#00d68f"
            palette={{
              ink: { cap: '#131a15', legend: '#c9f7d8' },
              ash: { cap: '#c9d8cd', legend: '#173822' },
              cobalt: { cap: '#0f9f68', legend: '#f4fff8' },
              lime: { cap: '#7be0a4', legend: '#15462c' },
              glass: { cap: '#e1f3e7', legend: '#1a7244' },
            }}
            className="about-keycap-orb"
            aria-label="Interactive sphere of technology and AI keycaps"
          />
        </Reveal>
        <Reveal className="about-copy">
          <span className="section-eyebrow">ABOUT G&A PROVIDERS</span>
          <h2>Technology that moves <span>ideas forward.</span></h2>
          <p>G&A Providers is a technology-focused company committed to building useful software products and delivering reliable digital solutions.</p>
          <p>We combine software engineering, modern technologies and practical problem-solving to help businesses and individuals bring their ideas to life.</p>
          <p>Our focus is on building products that solve real problems while delivering quality development services.</p>
          <a className="button button-outline" href="#why-us">Get to Know Us <ArrowUpRight size={15} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function ContactDetails() {
  const email = import.meta.env.VITE_CONTACT_EMAIL;
  const whatsapp = import.meta.env.VITE_WHATSAPP_CONTACT_URL;
  const instagram = import.meta.env.VITE_INSTAGRAM_URL;
  const linkedin = import.meta.env.VITE_LINKEDIN_URL;

  return (
    <div className="contact-details">
      <div className="contact-detail">
        <span className="contact-detail-icon"><Send size={17} /></span>
        <div><small>EMAIL</small>{email ? <a href={`mailto:${email}`}>{email}</a> : <span className="contact-placeholder">Email contact not configured</span>}</div>
      </div>
      <div className="contact-detail">
        <span className="contact-detail-icon"><Phone size={17} /></span>
        <div><small>WHATSAPP</small>{whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowUpRight size={13} /></a> : <span className="contact-placeholder">WhatsApp contact not configured</span>}</div>
      </div>
      <div className="contact-socials">
        <span>FIND US</span>
        {instagram ? <a href={instagram} target="_blank" rel="noreferrer">Instagram <ExternalLink size={12} /></a> : <span className="social-placeholder">Instagram · add URL</span>}
        {linkedin ? <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={12} /></a> : <span className="social-placeholder">LinkedIn · add URL</span>}
      </div>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
    if (!endpoint) {
      setStatus({
        type: 'error',
        message: 'This form is not connected yet. No inquiry was sent. Please check back after a contact service has been configured.',
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const inquiry = Object.fromEntries(formData.entries());
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      });
      if (!response.ok) throw new Error(`Inquiry request failed with status ${response.status}`);
      setStatus({ type: 'success', message: 'Thanks for reaching out. Your inquiry has been sent.' });
      form.reset();
    } catch (error) {
      console.error('Unable to submit contact inquiry:', error);
      setStatus({
        type: 'error',
        message: 'We could not confirm delivery of your inquiry. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label>Full Name<input name="name" type="text" autoComplete="name" placeholder="Your name" minLength="2" maxLength="120" required /></label>
        <label>Email Address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength="254" required /></label>
      </div>
      <div className="form-row">
        <label>Phone Number<input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" maxLength="40" required /></label>
        <label>Service / Product Interested In
          <select name="interest" defaultValue="" required>
            <option value="" disabled>Select an option</option>
            <option>Website Development</option>
            <option>App Development</option>
            <option>Software Testing</option>
            <option>Academic Projects & Technical Guidance</option>
            <option>G&A WhatsApp API</option>
            <option>Testing Automation Platform</option>
            <option>AI Voice Agents</option>
            <option>SkillArena</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label>Project Details<textarea name="details" placeholder="A little about what you have in mind..." rows="4" minLength="10" maxLength="4000" required /></label>
      <div className="form-submit-row">
        <button className="button" type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Submit Inquiry'} <ArrowRight size={16} />
        </button>
        <span>Your details are only used to respond to your inquiry.</span>
      </div>
      {status.message && <p className={`form-status form-status-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</p>}
    </form>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <Reveal className="contact-copy">
          <span className="section-eyebrow">LET’S TALK</span>
          <h2>Let’s build something <span>great together.</span></h2>
          <p>Have a project in mind, need a software solution or want to explore our products? Let’s talk.</p>
          <ContactDetails />
        </Reveal>
        <Reveal className="contact-form-wrap">
          <div className="form-heading"><span>START A CONVERSATION</span><span className="form-heading-dot" /></div>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const email = import.meta.env.VITE_CONTACT_EMAIL;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand />
            <p>Thoughtful software products and practical technology services to move your ideas forward.</p>
            <span className="footer-tagline">Building Products. Creating Possibilities.</span>
          </div>
          <div className="footer-links">
            <div><h3>Products</h3><a href="#products">G&A WhatsApp API</a><a href="#products">Testing Automation</a><a href="#products">AI Voice Agents</a><a href="#products">SkillArena</a></div>
            <div><h3>Services</h3><a href="#services">Website Development</a><a href="#services">App Development</a><a href="#services">Software Testing</a><a href="#services">Technical Guidance</a></div>
            <div><h3>Company</h3><a href="#about">About Us</a><a href="#why-us">Why G&A</a><a href="#contact">Contact</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} G&A Providers. All rights reserved.</span>
          <a href={email ? `mailto:${email}` : '#contact'}>{email || 'Contact details not configured'} <ArrowUpRight size={13} /></a>
          <a href="#home" className="back-top">Back to top <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Products />
        <Services />
        <WhyUs />
        <Technologies />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
