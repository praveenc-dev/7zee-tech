import React, { useEffect, useMemo, useRef, useState } from 'react';

const services = [
  { icon: '🌐', title: 'Web Development', description: 'Landing pages, e-commerce, corporate sites â€” mobile-first, fast-loading, beautifully designed.' },
  { icon: '📈', title: 'SEO & Marketing', description: 'Google rankings, Google Ads, Meta Ads, social media â€” your business in front of the right people.' },
  { icon: '🤖', title: 'AI Automation', description: 'AI chatbots, WhatsApp automation, voice AI, CRM integration â€” work smarter, not harder.' },
  { icon: '💰', title: 'Financial Services', description: 'Life, health & motor insurance, mutual funds, SIP, Demat accounts â€” secure your financial future.' },
  { icon: '💼', title: 'Business Services', description: 'GST, company registration, trademark, accounting â€” complete compliance support.' },
  { icon: '🎓', title: 'Training & Courses', description: 'Web development, digital marketing, AI tools, stock market basics â€” upskill your career.' },
];

const reviews = [
  { stars: '★★★★★', text: 'Excellent work and on-time delivery. Our website looks very professional now. Business enquiries increased 3x!', author: 'Ramesh Kumar', company: 'JVR Enterprises, Madurai', avatar: 'RK' },
  { stars: '★★★★★', text: 'SEO results visible within 2 months. Google ranking improved so much. Highly professional team.', author: 'Priya Textiles', company: 'Chennai', avatar: 'PT' },
  { stars: '★★★★★', text: 'WhatsApp automation and chatbot setup was smooth. Very happy with the support and fast response time.', author: 'Sri Enterprises', company: 'Trichy', avatar: 'SE' },
];

const internReviews = [
  { stars: '★★★★★', text: 'The internship gave me real product experience and helped me build confidence with client work.', author: 'Anita R.', company: 'Intern, Madurai', avatar: 'AR' },
  { stars: '★★★★★', text: 'I learned modern workflows and shipped a live site with a supportive team. The process was clean and structured.', author: 'Suresh P.', company: 'Intern, Chennai', avatar: 'SP' },
  { stars: '★★★★★', text: 'Great mentorship and practical exposure. The project work felt professional from day one.', author: 'Meena S.', company: 'Intern, Trichy', avatar: 'MS' },
];

const portfolioItems = [
  { emoji: '💧', title: 'Venus Pumps', details: 'Water management solutions, Madurai', tag: 'E-commerce', background: 'linear-gradient(135deg,#0a1628,#1a3a6b)' },
  { emoji: '👕', title: 'Lio Brand', details: 'Luxury fashion retail', tag: 'Fashion', background: 'linear-gradient(135deg,#1a1a1a,#2a2a2a)' },
  { emoji: '💼', title: 'Sri Vinayaga HR', details: 'Staffing agency, Chennai', tag: 'Corporate', background: 'linear-gradient(135deg,#0a2a0a,#1a4a1a)' },
  { emoji: '🎉', title: 'PR Events', details: 'Event management, Madurai', tag: 'Events', background: 'linear-gradient(135deg,#2a1a0a,#4a2a0a)' },
  { emoji: '🏗️', title: 'Your business next?', details: "Let's build something great together", tag: 'Coming soon', background: 'linear-gradient(135deg,#1a0a2a,#2a1a4a)' },
];

function PortfolioSwiper({ items }) {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, items.length);
  }, [items]);

  const scrollTo = (i) => {
    const el = slideRefs.current[i];
    if (el) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActive(i);
  };

  const prev = () => scrollTo(Math.max(0, active - 1));
  const next = () => scrollTo(Math.min(items.length - 1, active + 1));

  useEffect(() => {
    const c = containerRef.current;
    if (!c) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    c.addEventListener('keydown', onKey);
    return () => c.removeEventListener('keydown', onKey);
  }, [active, items.length]);

  return (
    <div className="portfolio-swiper reveal reveal-left">
      <button className="swipe-btn prev" type="button" onClick={prev} aria-label="Previous">‹</button>
      <div className="swiper-container" ref={containerRef} tabIndex={0} role="list">
        {items.map((item, i) => (
          <div
            key={item.title}
            ref={(el) => (slideRefs.current[i] = el)}
            className={`swiper-slide${i === active ? ' active' : ''}`}
            role="listitem"
          >
            <div className="portfolio-card">
              <div className="portfolio-thumb" style={{ background: item.background }}>
                <span style={{ fontSize: '3rem' }}>{item.emoji}</span>
                <div className="overlay" />
              </div>
              <div className="portfolio-info">
                <h4>{item.title}</h4>
                <p>{item.details}</p>
                <span className="portfolio-tag">{item.tag}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="swipe-btn next" type="button" onClick={next} aria-label="Next">›</button>
    </div>
  );
}

function ServicesSwiper({ items }) {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, items.length);
  }, [items]);

  const scrollTo = (i) => {
    const el = slideRefs.current[i];
    if (el) el.scrollIntoView({
      behavior: 'smooth',
      inline: 'center', block: 'nearest'
    });
    setActive(i);
  };

  const prev = () => scrollTo(Math.max(0, active - 1));
  const next = () => scrollTo(Math.min(items.length - 1, active + 1));

  return (
    <div className="services-swiper reveal reveal-right">
      <button className="swipe-btn prev" type="button" onClick={prev} aria-label="Previous service">‹</button>
      <div className="swiper-container" ref={containerRef} tabIndex={0} role="list">
        {items.map((item, i) => (
          <div
            key={item.title}
            ref={(el) => (slideRefs.current[i] = el)}
            className={`swiper-slide service-slide${i === active ? ' active' : ''}`}
            role="listitem"
          >
            <div className="service-card">
              <div className="service-icon-large">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="swipe-btn next" type="button" onClick={next} aria-label="Next service">›</button>
    </div>
  );
}

function InternsSwiper({ items }) {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const [active, setActive] = useState(0);

  // useEffect(() => {
  //   slideRefs.current = slideRefs.current.slice(0, items.length);
  // }, [items]);
  useEffect(() => {

    const autoSlide = setInterval(() => {

      setActive((prev) => {

        const nextIndex =
          prev + 1 >= items.length ? 0 : prev + 1;


        const container = containerRef.current;

        if (container) {

          container.scrollTo({

            left: container.clientWidth * nextIndex,

            behavior: "smooth"

          });

        }


        return nextIndex;

      });


    }, 3000);


    return () => clearInterval(autoSlide);


  }, [items.length]);

  const scrollTo = (i) => {

    const container = containerRef.current;

    if (container) {

      container.scrollTo({

        left: container.clientWidth * i,

        behavior: "smooth"

      });

    }

    setActive(i);

  };

  const prev = () => scrollTo(Math.max(0, active - 1));
  const next = () => scrollTo(Math.min(items.length - 1, active + 1));


  return (
    <div className="interns-swiper reveal reveal-right">
      <button className="swipe-btn prev" type="button" onClick={prev} aria-label="Previous intern review">‹</button>
      <div className="swiper-container" ref={containerRef} tabIndex={0} role="list">
        {items.map((item, i) => (
          <div
            key={item.author}
            ref={(el) => (slideRefs.current[i] = el)}
            className={`swiper-slide intern-slide${i === active ? ' active' : ''}`}
            role="listitem"
          >
            <div className="intern-review-card">
              <div className="intern-review-header">
                <div className="stars">{item.stars}</div>
                <div className="intern-label">Intern feedback</div>
              </div>
              <p className="intern-review-text">{item.text}</p>
              <div className="intern-author">
                <div className="intern-avatar">{item.avatar}</div>
                <div>
                  <div className="author-name">{item.author}</div>
                  <div className="author-company">{item.company}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="swipe-btn next" type="button" onClick={next} aria-label="Next intern review">›</button>
    </div>
  );
}

function ReviewsSwiper({ items }) {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, items.length);
  }, [items]);

  const scrollTo = (i) => {
    const el = slideRefs.current[i];
    if (el) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActive(i);
  };

  const prev = () => scrollTo(Math.max(0, active - 1));
  const next = () => scrollTo(Math.min(items.length - 1, active + 1));

  return (
    <div className="reviews-swiper reveal reveal-right">
      <button className="swipe-btn prev" type="button" onClick={prev} aria-label="Previous review">‹</button>
      <div className="swiper-container" ref={containerRef} tabIndex={0} role="list">
        {items.map((item, i) => (
          <div
            key={item.author}
            ref={(el) => (slideRefs.current[i] = el)}
            className={`swiper-slide review-slide${i === active ? ' active' : ''}`}
            role="listitem"
          >
            <div className="review-card">
              <div className="stars">{item.stars}</div>
              <p className="review-text">{item.text}</p>
              <div className="review-author">
                <div className="review-avatar">{item.avatar}</div>
                <div>
                  <div className="review-name">{item.author}</div>
                  <div className="review-company">{item.company}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="swipe-btn next" type="button" onClick={next} aria-label="Next review">›</button>
    </div>
  );
}

const pricingPlans = [
  { name: 'Starter', price: '?4,999', subtitle: 'Perfect to get started', features: ['5 pages website', 'Mobile responsive', 'Contact form', 'WhatsApp button', 'Basic SEO setup', 'Google Business setup'], buttonClass: 'btn-price-outline', advance: 999, value: 'Starter â€” ?4,999' },
  { name: 'Professional', price: '?9,999', subtitle: 'For growing businesses', features: ['10 pages website', 'Full SEO setup', 'Google Business profile', 'Social media setup', 'Speed optimization', '1 month support'], buttonClass: 'btn-price-gold', advance: 1999, value: 'Professional â€” ?9,999', featured: true },
  { name: 'Premium', price: '?19,999', subtitle: 'Complete digital presence', features: ['Unlimited pages', 'AI chatbot integration', 'WhatsApp automation', 'CRM integration', 'Advanced SEO', '3 months support'], buttonClass: 'btn-price-outline', advance: 4999, value: 'Premium â€” ?19,999' },
];

const calcOptions = {
  pages: [
    { label: '5 pages', value: '3999' },
    { label: '10 pages', value: '6999' },
    { label: '15 pages', value: '9999' },
    { label: '20+ pages', value: '14999' },
  ],
  seo: [
    { label: 'No SEO', value: '0' },
    { label: 'Basic SEO (+?2,000)', value: '2000' },
    { label: 'Full SEO (+?5,000)', value: '5000' },
  ],
  wa: [
    { label: 'No', value: '0' },
    { label: 'WhatsApp button (+?1,500)', value: '1500' },
    { label: 'AI chatbot (+?5,000)', value: '5000' },
  ],
  ec: [
    { label: 'No', value: '0' },
    { label: 'Basic shop (+?8,000)', value: '8000' },
    { label: 'Full store (+?15,000)', value: '15000' },
  ],
  logo: [
    { label: 'No', value: '0' },
    { label: 'Logo design (+?2,000)', value: '2000' },
  ],
};

const contactItems = [
  { icon: '??', title: 'Praveen Kumar', description: 'Founder, 7 Zee Tech' },
  { icon: '??', title: 'Phone / WhatsApp', description: <a href="tel:9943910452">+91 99439 10452</a> },
  { icon: '??', title: 'Email', description: <a href="mailto:rekhachandran75@gmail.com">rekhachandran75@gmail.com</a> },
  { icon: '??', title: 'Website', description: <a href="https://7zeetech.com" target="_blank" rel="noreferrer">7zeetech.com</a> },
  { icon: '??', title: 'Location', description: 'Tamil Nadu, India' },
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  business: '',
  package: 'Starter â€” ?4,999',
  desc: '',
  budget: 'Under ?5,000',
  timeline: 'Urgent (within 1 week)',
};

function Home() {
  const [theme, setTheme] = useState('dark');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [calc, setCalc] = useState({ pages: '3999', seo: '0', wa: '0', ec: '0', logo: '0' });
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [years, setYears] = useState(0);
  const bookingRef = useRef(null);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const animateValue = (target, setter) => {
      let current = 0;
      const step = Math.ceil(target / 50);
      const interval = window.setInterval(() => {
        current = Math.min(current + step, target);
        setter(current);
        if (current >= target) {
          window.clearInterval(interval);
        }
      }, 40);
      return interval;
    };

    const timeout = window.setTimeout(() => {
      animateValue(150, setProjects);
      animateValue(120, setClients);
      animateValue(5, setYears);
    }, 600);

    return () => window.clearTimeout(timeout);
  }, []);

  const total = useMemo(() => Number(calc.pages) + Number(calc.seo) + Number(calc.wa) + Number(calc.ec) + Number(calc.logo), [calc]);

  const advance = useMemo(() => {
    const adv = Math.round(total * 0.2 / 100) * 100;
    return Math.max(adv, 999);
  }, [total]);

  const breakdown = useMemo(() => {
    const parts = [calcOptions.pages.find((item) => item.value === calc.pages)?.label + ' base'];
    if (calc.seo !== '0') parts.push(`SEO +?${Number(calc.seo).toLocaleString('en-IN')}`);
    if (calc.wa !== '0') parts.push(`Chat/WA +?${Number(calc.wa).toLocaleString('en-IN')}`);
    if (calc.ec !== '0') parts.push(`Shop +?${Number(calc.ec).toLocaleString('en-IN')}`);
    if (calc.logo !== '0') parts.push(`Logo +?${Number(calc.logo).toLocaleString('en-IN')}`);
    return parts.join(' Â· ');
  }, [calc]);

  const planAdvance = useMemo(() => {
    if (form.package.includes('4,999')) return '?999';
    if (form.package.includes('9,999')) return '?1,999';
    if (form.package.includes('19,999')) return '?4,999';
    return '?999';
  }, [form.package]);

  const handleCalcChange = (field) => (event) => {
    setCalc((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleFormChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileNavOpen(false);
    }
  };

  const handleSelectPlan = (value) => {
    setForm((prev) => ({ ...prev, package: value }));
    handleScroll('booking');
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handlePay = () => {
    setBookingSuccess(true);
    setStep(3);
  };

  // document.querySelector(".offer-close")
  //   .addEventListener("click", () => {
  //     document.querySelector(".offer-popup").style.display = "none";
  //   });

  document.addEventListener("click", () => {

    const closeBtn = document.querySelector(".offer-close");
    const popup = document.querySelector(".offer-popup");

    if (closeBtn && popup) {

      closeBtn.onclick = function () {

        popup.style.display = "none";

      };

    }

  });

  return (
    <div className="app">
      <nav>
        <a href="#hero" className="nav-logo" onClick={(event) => { event.preventDefault(); handleScroll('hero'); }}>

          <span>7 ZEE TECH</span>
        </a>
        <div className="nav-links">
          <button type="button" onClick={() => handleScroll('services')}>Services</button>
          <button type="button" onClick={() => handleScroll('portfolio')}>Work</button>
          <button type="button" onClick={() => handleScroll('pricing')}>Pricing</button>
          <button type="button" onClick={() => handleScroll('contact')}>Contact</button>
        </div>
        <div className="nav-right">
          <button className="theme-toggle" type="button" onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} aria-label="Toggle theme" />
          <button className="btn-nav" type="button" onClick={() => handleScroll('booking')}>Get Quote</button>
          <button className="hamburger" type="button" onClick={() => setMobileNavOpen((prev) => !prev)} aria-label="Menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav${mobileNavOpen ? ' open' : ''}`}>
        <button type="button" onClick={() => handleScroll('services')}>Services</button>
        <button type="button" onClick={() => handleScroll('portfolio')}>Work</button>
        <button type="button" onClick={() => handleScroll('pricing')}>Pricing</button>
        <button type="button" onClick={() => handleScroll('calculator')}>Calculator</button>
        <button type="button" onClick={() => handleScroll('contact')}>Contact</button>
      </div>

      <section id="hero">
        <div className="hero-bg">
          <div className="hero-grid" />
        </div>
        <div className="hero-content reveal reveal-scale">
          <div className="hero-badge">Madurai's Premium Digital Agency</div>
          <h1 className="hero-title">
            Build. Grow.<br />
            <span className="gold">Protect. Invest.</span>
          </h1>
          <p className="hero-sub">
            Websites, SEO, AI Automation, Insurance &amp; Investments â€” all under one roof. One brand. Unlimited growth.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" type="button" onClick={() => handleScroll('booking')}>Start My Project</button>
            <button className="btn-outline" type="button" onClick={() => handleScroll('portfolio')}>View Our Work</button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat reveal reveal-fade">
              <div className="num">{projects > 0 ? `${projects}+` : '0'}</div>
              <div className="lbl">Projects Done</div>
            </div>
            <div className="hero-stat reveal reveal-fade">
              <div className="num">{clients > 0 ? `${clients}+` : '0'}</div>
              <div className="lbl">Happy Clients</div>
            </div>
            <div className="hero-stat reveal reveal-fade">
              <div className="num">{years > 0 ? `${years}yrs` : '0'}</div>
              <div className="lbl">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      <div class="leading-marquee">

        <div class="marquee-track">

          <div class="marquee-content">

            <span>🚀 Leading Manufacturer</span>
            <span>⚙️ Premium Quality Machines</span>
            <span>✨ 100% Food Grade Stainless Steel</span>
            <span>🏆 Trusted By Thousands Of Customers</span>
            <span>🔧 Custom Machine Solutions</span>

          </div>


          <div class="marquee-content">

            <span>🚀 Leading Manufacturer</span>
            <span>⚙️ Premium Quality Machines</span>
            <span>✨ 100% Food Grade Stainless Steel</span>
            <span>🏆 Trusted By Thousands Of Customers</span>
            <span>🔧 Custom Machine Solutions</span>

          </div>

        </div>

      </div>

      <section id="services">
        <div className="container">
          <div className="section-label reveal">What we offer</div>
          <h2 className="section-title reveal">Everything your business needs</h2>
          <p className="section-sub reveal">From a simple website to full business automation — we do it all.</p>
          <ServicesSwiper items={services} />
        </div>
      </section>


      <section id="interns">
        <div className="client-reviews">
          <div className="container">
            <div className="section-label reveal">Intern reviews</div>
            <h2 className="section-title reveal">What our interns say</h2>
            <p className="section-sub reveal">Real experiences from learners who built live projects with us.</p>
            <div className="reviews-content reveal classic-review-section">
              <div className="row align-items-center justify-content-between">
                <div className="col-lg-5">
                  <div className="review-intro">
                    <h3>Clean, trusted feedback</h3>
                    <p>These short reviews show the value, clarity, and confidence our intern partners experienced.</p>
                  </div>
                </div>
                <div className="col-lg-7">
                  <InternsSwiper items={internReviews} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews">
        <div className="container">
          <div className="section-label reveal">Client reviews</div>
          <h2 className="section-title reveal">What our clients say</h2>
          <p className="section-sub reveal">Real businesses. Real results. Real trust.</p>
          <ReviewsSwiper items={reviews} />
        </div>
      </section>

      <section id="portfolio">
        <div className="container">
          <div className="section-label reveal">Our work</div>
          <h2 className="section-title reveal">Featured projects</h2>
          <p className="section-sub reveal">Scroll through to see what we've built for businesses across Tamil Nadu.</p>
          <PortfolioSwiper items={portfolioItems} />
        </div>
      </section>

      <section id="pricing">
        <div className="container">
          <div className="section-label reveal">Packages</div>
          <h2 className="section-title reveal">Transparent pricing</h2>
          <p className="section-sub reveal">All plans include mobile responsive design, contact form, and WhatsApp integration.</p>
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <div key={plan.name} className={`price-card reveal${plan.featured ? ' featured' : ''}`}>
                {plan.featured && <div className="popular-badge">Most Popular</div>}
                <div className="price-name">{plan.name}</div>
                <div className="price-amount">{plan.price}</div>
                <div className="price-sub">{plan.subtitle}</div>
                <ul className="price-features">
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <button className={`btn-price ${plan.buttonClass}`} type="button" onClick={() => handleSelectPlan(plan.value)}>
                  Book â€” Pay ?{plan.advance.toLocaleString('en-IN')} advance
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="calculator">
        <div className="container">
          <div className="section-label reveal">Estimate</div>
          <h2 className="section-title reveal">Instant project calculator</h2>
          <p className="section-sub reveal">Get an instant estimate. Customise based on your needs.</p>
          <div className="calc-wrapper">
            <div className="calc-inputs reveal">
              <div className="calc-group">
                <label htmlFor="cPages">Number of pages</label>
                <select id="cPages" value={calc.pages} onChange={handleCalcChange('pages')}>
                  {calcOptions.pages.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </div>
              <div className="calc-group">
                <label htmlFor="cSEO">SEO setup</label>
                <select id="cSEO" value={calc.seo} onChange={handleCalcChange('seo')}>
                  {calcOptions.seo.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </div>
              <div className="calc-group">
                <label htmlFor="cWA">WhatsApp / chatbot</label>
                <select id="cWA" value={calc.wa} onChange={handleCalcChange('wa')}>
                  {calcOptions.wa.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </div>
              <div className="calc-group">
                <label htmlFor="cEC">E-commerce / shop</label>
                <select id="cEC" value={calc.ec} onChange={handleCalcChange('ec')}>
                  {calcOptions.ec.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </div>
              <div className="calc-group">
                <label htmlFor="cLogo">Logo design</label>
                <select id="cLogo" value={calc.logo} onChange={handleCalcChange('logo')}>
                  {calcOptions.logo.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </div>
            </div>
            <div className="calc-result reveal">
              <div className="calc-label-sm">Estimated cost</div>
              <div className="calc-price">?{total.toLocaleString('en-IN')}</div>
              <div className="calc-breakdown">{breakdown}</div>
              <button className="btn-primary" type="button" style={{ width: '100%', marginTop: '0.5rem' }} onClick={() => handleScroll('booking')}>Book this project ?</button>
              <div className="calc-advance">Advance: <span className="advance-amount">{advance.toLocaleString('en-IN')}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" ref={bookingRef}>
        <div className="container">
          <div className="section-label reveal">Get started</div>
          <h2 className="section-title reveal">Book your project</h2>
          <p className="section-sub reveal">Fill in your details, pay a small advance, and we get started within 24 hours.</p>
          <div className="booking-wrapper reveal">
            <div className="booking-header">
              <h3>Project booking</h3>
              <p>Secure advance payment via Razorpay Â· UPI, cards, net banking</p>
            </div>
            <div className="step-indicator">
              <div className={`step-tab${step === 1 ? ' active' : step > 1 ? ' done' : ''}`}>1. Your details</div>
              <div className={`step-tab${step === 2 ? ' active' : step > 2 ? ' done' : ''}`}>2. Project info</div>
              <div className={`step-tab${step === 3 ? ' active' : step > 3 ? ' done' : ''}`}>3. Payment</div>
            </div>
            <div className="booking-body">
              {bookingSuccess ? (
                <div className="success-box">
                  <div className="success-icon">?</div>
                  <h3>Booking confirmed!</h3>
                  <p>
                    Payment received. Your project details are saved.<br />Admin notified via email &amp; WhatsApp.<br /><br />
                    <strong>We'll contact you within 2 hours.</strong>
                  </p>
                </div>
              ) : (
                <>
                  {step === 1 && (
                    <div>
                      <div className="form-grid">
                        <div className="form-group">
                          <label htmlFor="fName">Your name</label>
                          <input id="fName" type="text" value={form.name} onChange={handleFormChange('name')} placeholder="Eg: Karthik" />
                        </div>
                        <div className="form-group">
                          <label htmlFor="fPhone">Phone number</label>
                          <input id="fPhone" type="tel" value={form.phone} onChange={handleFormChange('phone')} placeholder="9876543210" />
                        </div>
                        <div className="form-group">
                          <label htmlFor="fEmail">Email address</label>
                          <input id="fEmail" type="email" value={form.email} onChange={handleFormChange('email')} placeholder="you@email.com" />
                        </div>
                        <div className="form-group">
                          <label htmlFor="fBiz">Business name</label>
                          <input id="fBiz" type="text" value={form.business} onChange={handleFormChange('business')} placeholder="Your company name" />
                        </div>
                      </div>
                      <div className="form-actions">
                        <button className="btn-form-next" type="button" onClick={handleNext}>Next: Project info ?</button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <div className="form-grid">
                        <div className="form-group full">
                          <label htmlFor="fPackage">Package</label>
                          <select id="fPackage" value={form.package} onChange={handleFormChange('package')}>
                            <option>Starter â€” ?4,999</option>
                            <option>Professional â€” ?9,999</option>
                            <option>Premium â€” ?19,999</option>
                            <option>Custom project</option>
                          </select>
                        </div>
                        <div className="form-group full">
                          <label htmlFor="fDesc">Describe your project</label>
                          <textarea id="fDesc" value={form.desc} onChange={handleFormChange('desc')} placeholder="Tell us about your business and what you need on the website..." />
                        </div>
                        <div className="form-group">
                          <label htmlFor="fBudget">Budget range</label>
                          <select id="fBudget" value={form.budget} onChange={handleFormChange('budget')}>
                            <option>Under ?5,000</option>
                            <option>?5,000 â€“ ?10,000</option>
                            <option>?10,000 â€“ ?20,000</option>
                            <option>?20,000+</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="fTimeline">Expected timeline</label>
                          <select id="fTimeline" value={form.timeline} onChange={handleFormChange('timeline')}>
                            <option>Urgent (within 1 week)</option>
                            <option>Normal (2â€“3 weeks)</option>
                            <option>Flexible (1 month)</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-actions">
                        <button className="btn-form-back" type="button" onClick={handlePrev}>? Back</button>
                        <button className="btn-form-next" type="button" onClick={handleNext}>Next: Payment ?</button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <div className="summary-row">
                        <span className="key">Client name</span>
                        <span className="val">{form.name || 'â€”'}</span>
                      </div>
                      <div className="summary-row">
                        <span className="key">Phone</span>
                        <span className="val">{form.phone || 'â€”'}</span>
                      </div>
                      <div className="summary-row">
                        <span className="key">Package</span>
                        <span className="val">{form.package}</span>
                      </div>
                      <div className="summary-row">
                        <span className="key">Timeline</span>
                        <span className="val">{form.timeline}</span>
                      </div>
                      <div className="summary-row total">
                        <span className="key">Advance to pay</span>
                        <span className="val">{planAdvance}</span>
                      </div>
                      <button className="razorpay-btn" type="button" onClick={handlePay}>?? Pay Advance with Razorpay</button>
                      <div className="security-note">?? Secured by Razorpay Â· UPI Â· Cards Â· Net Banking Â· Wallets</div>
                      <div className="form-actions" style={{ marginTop: '1rem' }}>
                        <button className="btn-form-back" type="button" onClick={handlePrev}>? Back</button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="section-label reveal">Get in touch</div>
          <h2 className="section-title reveal">Let's talk about your project</h2>
          <p className="section-sub reveal">We're based in Tamil Nadu and serve clients all over India.</p>
          <div className="contact-grid">
            <div className="contact-info reveal">
              {contactItems.map((item) => (
                <div key={item.title} className="contact-item">
                  <div className="contact-icon">{item.icon}</div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="contact-form reveal">
              <input type="text" placeholder="Your name" />
              <input type="tel" placeholder="Phone number" />
              <input type="email" placeholder="Email address" />
              <textarea placeholder="Tell us about your project..." />
              <button className="btn-primary" type="button">Send Message</button>
            </div>
          </div>
        </div>
      </section>

      <div class="offer-popup">
        <button class="offer-close">×</button>
        <div class="offer-icon">
          🎉
        </div>
        <div class="offer-content">
          <h4>Festival Offer</h4>
          <p>
            This Month Special<br />
            Get <b>20% OFF</b>
          </p>
          <a href="#contact">
            Grab Offer
          </a>
        </div>
      </div>

      <footer>
        <div className="footer-logo">

          <span>7 ZEE TECH</span>
        </div>
        <div className="footer-links">
          <button type="button" onClick={() => handleScroll('services')}>Services</button>
          <button type="button" onClick={() => handleScroll('portfolio')}>Work</button>
          <button type="button" onClick={() => handleScroll('pricing')}>Pricing</button>
          <button type="button" onClick={() => handleScroll('calculator')}>Calculator</button>
          <button type="button" onClick={() => handleScroll('contact')}>Contact</button>
        </div>
        <div className="footer-copy">Â© 2025 7 Zee Tech. All rights reserved. | One Brand. Unlimited Growth.</div>
      </footer>

      <a className="wa-float" href="https://wa.me/919943910452?text=Hi%207%20Zee%20Tech%2C%20I%20need%20a%20website%20for%20my%20business" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}



export default Home;
