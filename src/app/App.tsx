import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronRight, Phone, Mail, MapPin, Star, Award, Users, Home, Building2, Hotel, Wrench } from "lucide-react";

const BRAND = {
  blue: "#1E5AA8",
  gold: "#C79A2D",
  charcoal: "#1c1c1e",
  white: "#ffffff",
};

const NAV_LINKS = ["Services", "Projects", "About", "Why EVOT", "Contact"];

const SERVICES = [
  {
    icon: Home,
    title: "Residential Design",
    desc: "Bespoke living spaces crafted to reflect your personality — from intimate apartments to expansive private estates across Nigeria.",
    tag: "Homes & Villas",
  },
  {
    icon: Building2,
    title: "Commercial Interiors",
    desc: "Corporate offices, retail environments, and brand-aligned workspaces designed for productivity, identity, and lasting impression.",
    tag: "Offices & Retail",
  },
  {
    icon: Hotel,
    title: "Hospitality & Leisure",
    desc: "Hotels, lounges, and event venues transformed into immersive, experience-first environments that guests remember.",
    tag: "Hotels & Venues",
  },
  {
    icon: Wrench,
    title: "Renovation & Styling",
    desc: "Full-scope renovation management and space styling — curating furniture, art, and finishes for a complete transformation.",
    tag: "Refresh & Revive",
  },
];

const PROJECTS = [
  {
    title: "The Eko Penthouse",
    location: "Victoria Island, Lagos",
    category: "Residential",
    year: "2024",
    img: "https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=800&h=600&fit=crop&auto=format",
    alt: "Elegant living room with arched window and luxury seating",
  },
  {
    title: "Meridian Dining Suite",
    location: "Ikoyi, Lagos",
    category: "Residential",
    year: "2024",
    img: "https://images.unsplash.com/photo-1684928365214-5392bfb8a57e?w=800&h=600&fit=crop&auto=format",
    alt: "Grand dining room with marble floor and chandelier",
  },
  {
    title: "Azure Sky Retreat",
    location: "Abuja, FCT",
    category: "Hospitality",
    year: "2023",
    img: "https://images.unsplash.com/photo-1590490359854-dfba19688d70?w=800&h=600&fit=crop&auto=format",
    alt: "Luxury hotel suite bedroom with warm lighting",
  },
  {
    title: "The Lekki Residence",
    location: "Lekki Phase 1, Lagos",
    category: "Residential",
    year: "2023",
    img: "https://images.unsplash.com/photo-1748440755578-45ddfa91d672?w=800&h=600&fit=crop&auto=format",
    alt: "Modern luxurious living room interior",
  },
];

const TESTIMONIALS = [
  {
    quote: "EVOT Designs redefined what our home means to us. Every room tells a story — one we are deeply proud to live in every single day.",
    name: "Adaeze Okonkwo",
    title: "Homeowner, Victoria Island",
    initials: "AO",
  },
  {
    quote: "The team brought an unmatched level of professionalism and creativity. Our office has become a conversation piece for every client who walks through the door.",
    name: "Chukwuemeka Nwosu",
    title: "CEO, Meridian Capital Group",
    initials: "CN",
  },
  {
    quote: "From concept to completion, EVOT delivered beyond expectations. The attention to detail is extraordinary — truly a world-class studio right here in Nigeria.",
    name: "Fatima Al-Hassan",
    title: "Director, Abuja Cultural Foundation",
    initials: "FA",
  },
];

const LOGOS = [
  
        { name: "SaverTech", logo: "/assets/logo/savertech.png" },
        { name: "RCCG", logo: "/assets/logo/redeem.jpg" },
        { name: "Royal Biles", logo: "/assets/logo/royal.jpg" },
        { name: "Oyo State", logo: "/assets/logo/oyo.jpg" },
        { name: "Shortlet", logo: "/assets/logo/short.jpg" },
        { name: "OyO sports", logo: "/assets/logo/oyo-govt.jpg" },
        { name: "Allianz", logo: "/assets/logo/allianz.jpg" },
        { name: "Cardify", logo: "/assets/logo/CardifyLogo.png" },
      
    ]

const REASONS = [
  {
    number: "01",
    title: "Nigerian Craftsmanship, Global Standards",
    desc: "We blend deep knowledge of local materials and culture with international design principles — delivering spaces that feel rooted and refined.",
  },
  {
    number: "02",
    title: "End-to-End Project Management",
    desc: "From concept sketches to final installation, EVOT manages every phase with precision, protecting your timeline and your investment.",
  },
  {
    number: "03",
    title: "Curated Supplier Network",
    desc: "Access to premium furniture houses, artisans, and material suppliers across Europe, Asia, and Africa — exclusively for our clients.",
  },
  {
    number: "04",
    title: "12 Years of Proven Excellence",
    desc: "Over 200 completed projects across Lagos, Abuja, and Port Harcourt, with a client retention rate above 85%.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* ── NAV ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          boxShadow: scrolled ? "0 1px 0 rgba(30,90,168,0.08)" : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="logo" width={200} height={200} />
          </div>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="text-sm font-medium tracking-wide transition-colors duration-200"
                  style={{
                    color: scrolled ? BRAND.charcoal : "rgba(255,255,255,0.88)",
                    fontFamily: "'Manrope', sans-serif",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = BRAND.gold)}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = scrolled
                      ? BRAND.charcoal
                      : "rgba(255,255,255,0.88)")
                  }
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="text-sm font-semibold tracking-wide px-6 py-2.5 transition-all duration-200"
              style={{
                background: BRAND.gold,
                color: BRAND.white,
                fontFamily: "'Manrope', sans-serif",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#a8821e")}
              onMouseLeave={(e) => (e.currentTarget.style.background = BRAND.gold)}
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ color: scrolled ? BRAND.charcoal : BRAND.white }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-border px-6 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-sm font-medium text-foreground py-1"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="block text-center text-sm font-semibold text-white py-3 mt-2"
              style={{ background: BRAND.gold }}
              onClick={() => setMenuOpen(false)}
            >
              Book Consultation
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[680px] flex items-end pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gray-900">
          <img
            src="https://images.unsplash.com/photo-1745301558339-44eb3217d5da?w=1800&h=1000&fit=crop&auto=format"
            alt="Luxurious modern living room designed by EVOT Designs"
            className="w-full h-full object-cover opacity-70"
          />
        </div>
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,18,35,0.88) 0%, rgba(10,18,35,0.40) 50%, rgba(10,18,35,0.10) 100%)",
          }}
        />
        {/* Gold accent line */}
        <div
          className="absolute left-10 top-1/3 w-px"
          style={{ height: "120px", background: BRAND.gold, opacity: 0.7 }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-2xl">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-5 font-medium"
              style={{ color: BRAND.gold }}
            >
              Award-Worthy Interior Design · Nigeria
            </p>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6 font-normal"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Spaces That
              <br />
              <em className="not-italic" style={{ color: BRAND.gold }}>
                Speak
              </em>{" "}
              for You
            </h1>
            <p className="text-base md:text-lg text-white/75 leading-relaxed mb-10 max-w-lg font-light">
              EVOT Designs crafts exceptional interiors for discerning homes and
              businesses across Lagos, Abuja, and beyond — where every detail
              is intentional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-200"
                style={{ background: BRAND.gold, color: BRAND.white }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#a8821e";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = BRAND.gold;
                }}
              >
                Begin Your Project
                <ArrowRight size={16} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold tracking-wide border transition-all duration-200"
                style={{
                  color: BRAND.white,
                  borderColor: "rgba(255,255,255,0.35)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = BRAND.gold;
                  e.currentTarget.style.color = BRAND.gold;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
                  e.currentTarget.style.color = BRAND.white;
                }}
              >
                View Our Work
              </a>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
            {[
              { val: "200+", label: "Projects Delivered" },
              { val: "12 yrs", label: "Industry Experience" },
              { val: "85%", label: "Client Retention" },
              { val: "3 Cities", label: "Active Presence" },
            ].map(({ val, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span
                  className="text-xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif", color: BRAND.gold }}
                >
                  {val}
                </span>
                <span className="text-xs text-white/60 uppercase tracking-widest leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED IN ── */}
<section className="py-12 border-y border-border" style={{ background: "#f8f9fc" }}>
  <div className="max-w-7xl mx-auto px-6 lg:px-10">
    <div className="flex flex-col md:flex-row items-center gap-8">
      <p
        className="text-xs tracking-[0.2em] uppercase font-semibold whitespace-nowrap"
        style={{ color: BRAND.gold }}
      >
        As Featured In
      </p>
      <div className="hidden md:block w-px h-8 bg-border" />
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-20 md:gap-44">
        {[
          { name: "The Guardian", logo: "assets/logo/Guardian.png" },
          { name: "Vanguard", logo: "assets/logo/Vanguard.png" },
          { name: "ThisDay", logo: "assets/logo/thisday.png" },
        ].map(({ name, logo }) => (
          <div
            key={name}
            className=" grayscale hover:grayscale-0 transition-colors duration-200 "
          >
            <img
              src={logo}
              alt={name}
              width={120}
              height={60}
              className="h-10 w-auto md:h-10 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div>
              <p
                className="text-xs tracking-[0.25em] uppercase font-semibold mb-4"
                style={{ color: BRAND.gold }}
              >
                What We Do
              </p>
              <h2
                className="text-4xl md:text-5xl font-normal leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", color: BRAND.charcoal }}
              >
                Design Services
                <br />
                <em className="not-italic" style={{ color: BRAND.blue }}>
                  Tailored to You
                </em>
              </h2>
            </div>
            <div className="flex items-end">
              <p className="text-base text-muted-foreground leading-relaxed">
                From first consultation to final reveal, EVOT Designs offers a
                complete suite of interior design services — each one delivered
                with the same rigorous attention to craft and client experience.
              </p>
            </div>
          </div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(({ icon: Icon, title, desc, tag }) => (
              <div
                key={title}
                className="group p-8 border border-border bg-white flex flex-col gap-6 cursor-pointer transition-all duration-300"
                style={{ borderRadius: "2px" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = BRAND.blue;
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 12px 40px rgba(30,90,168,0.10)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div>
                  <div
                    className="w-10 h-10 flex items-center justify-center mb-5"
                    style={{ background: `${BRAND.blue}12` }}
                  >
                    <Icon size={18} style={{ color: BRAND.blue }} />
                  </div>
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase font-semibold"
                    style={{ color: BRAND.gold }}
                  >
                    {tag}
                  </span>
                  <h3
                    className="text-lg font-semibold mt-2 mb-3 leading-snug"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: BRAND.charcoal,
                    }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
                <div
                  className="flex items-center gap-1 text-xs font-semibold mt-auto transition-colors duration-200"
                  style={{ color: BRAND.blue }}
                >
                  Learn more <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section id="projects" className="py-28" style={{ background: "#f8f9fc" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p
                className="text-xs tracking-[0.25em] uppercase font-semibold mb-4"
                style={{ color: BRAND.gold }}
              >
                Our Portfolio
              </p>
              <h2
                className="text-4xl md:text-5xl font-normal leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", color: BRAND.charcoal }}
              >
                Featured Projects
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide shrink-0 transition-colors duration-200"
              style={{ color: BRAND.blue }}
              onMouseEnter={(e) => (e.currentTarget.style.color = BRAND.gold)}
              onMouseLeave={(e) => (e.currentTarget.style.color = BRAND.blue)}
            >
              View Full Portfolio <ArrowRight size={15} />
            </a>
          </div>

          {/* Project Grid — asymmetric */}
          <div className="grid lg:grid-cols-12 gap-5">
            {/* Featured large */}
            <div className="lg:col-span-7 group relative overflow-hidden bg-gray-200" style={{ borderRadius: "2px" }}>
              <img
                src={PROJECTS[0].img}
                alt={PROJECTS[0].alt}
                className="w-full h-80 lg:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,18,35,0.75) 0%, transparent 55%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span
                  className="text-[10px] tracking-[0.2em] uppercase font-semibold"
                  style={{ color: BRAND.gold }}
                >
                  {PROJECTS[0].category} · {PROJECTS[0].year}
                </span>
                <h3
                  className="text-2xl font-normal text-white mt-1 mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {PROJECTS[0].title}
                </h3>
                <p className="text-sm text-white/65 flex items-center gap-1.5">
                  <MapPin size={12} />
                  {PROJECTS[0].location}
                </p>
              </div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {PROJECTS.slice(1, 3).map((p) => (
                <div
                  key={p.title}
                  className="group relative overflow-hidden bg-gray-200 flex-1"
                  style={{ borderRadius: "2px" }}
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    className="w-full h-52 lg:h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ minHeight: "200px" }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10,18,35,0.72) 0%, transparent 55%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span
                      className="text-[10px] tracking-[0.2em] uppercase font-semibold"
                      style={{ color: BRAND.gold }}
                    >
                      {p.category} · {p.year}
                    </span>
                    <h3
                      className="text-lg font-normal text-white mt-0.5 mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-xs text-white/60 flex items-center gap-1">
                      <MapPin size={10} />
                      {p.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Full-width bottom card */}
            <div
              className="lg:col-span-12 group relative overflow-hidden bg-gray-200"
              style={{ borderRadius: "2px" }}
            >
              <img
                src={PROJECTS[3].img}
                alt={PROJECTS[3].alt}
                className="w-full h-60 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(10,18,35,0.80) 0%, rgba(10,18,35,0.20) 60%, transparent 100%)",
                }}
              />
              <div className="absolute inset-0 flex items-center px-10">
                <div>
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase font-semibold"
                    style={{ color: BRAND.gold }}
                  >
                    {PROJECTS[3].category} · {PROJECTS[3].year}
                  </span>
                  <h3
                    className="text-2xl font-normal text-white mt-1 mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {PROJECTS[3].title}
                  </h3>
                  <p className="text-sm text-white/60 flex items-center gap-1.5">
                    <MapPin size={12} />
                    {PROJECTS[3].location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY EVOT ── */}
      <section id="why-evot" className="py-28 relative overflow-hidden">
        {/* Background accent */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1/3 opacity-[0.03]"
          style={{ background: BRAND.blue }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            {/* Left */}
            <div>
              <p
                className="text-xs tracking-[0.25em] uppercase font-semibold mb-4"
                style={{ color: BRAND.gold }}
              >
                Our Advantage
              </p>
              <h2
                className="text-4xl md:text-5xl font-normal leading-tight mb-8"
                style={{ fontFamily: "'Playfair Display', serif", color: BRAND.charcoal }}
              >
                Why Choose
                <br />
                <em className="not-italic" style={{ color: BRAND.blue }}>
                  EVOT Designs
                </em>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-md">
                We are more than an interior design firm — we are your partners in
                building spaces that reflect your ambitions, your taste, and your legacy.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-200"
                style={{ background: BRAND.blue, color: BRAND.white }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#164a8a")}
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND.blue)}
              >
                Start a Conversation
                <ArrowRight size={15} />
              </a>

              {/* Award badge */}
              <div
                className="mt-12 inline-flex items-center gap-4 px-6 py-4 border"
                style={{ borderColor: `${BRAND.gold}40`, background: `${BRAND.gold}06` }}
              >
                <Award size={22} style={{ color: BRAND.gold }} />
                <div>
                  <div
                    className="text-xs font-bold tracking-wide"
                    style={{ color: BRAND.charcoal }}
                  >
                    Best Interior Studio — West Africa
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Africa Design Awards, 2023
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Reasons */}
            <div className="space-y-0">
              {REASONS.map(({ number, title, desc }, i) => (
                <div
                  key={number}
                  className="group flex gap-6 py-8 border-b border-border cursor-default transition-colors duration-200"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="text-3xl font-light shrink-0 mt-0.5 transition-colors duration-200"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: `${BRAND.blue}30`,
                    }}
                  >
                    {number}
                  </div>
                  <div>
                    <h3
                      className="text-base font-semibold mb-2 leading-snug"
                      style={{ color: BRAND.charcoal }}
                    >
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        id="testimonials"
        className="py-28"
        style={{ background: BRAND.blue }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <p
              className="text-xs tracking-[0.25em] uppercase font-semibold mb-4"
              style={{ color: BRAND.gold }}
            >
              Client Stories
            </p>
            <h2
              className="text-4xl md:text-5xl font-normal text-white leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Words from Those
              <br />
              We&apos;ve Served
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ quote, name, title, initials }) => (
              <div
                key={name}
                className="flex flex-col p-8 gap-6"
                style={{ background: "rgba(255,255,255,0.07)", borderRadius: "2px" }}
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      fill={BRAND.gold}
                      style={{ color: BRAND.gold }}
                    />
                  ))}
                </div>
                <p className="text-white/85 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div
                    className="w-9 h-9 flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: BRAND.gold }}
                  >
                    {initials}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{name}</div>
                    <div className="text-white/50 text-xs">{title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUSTED BY (MARQUEE) ── */}
<section className="py-24 overflow-hidden" style={{ background: "#f8f9fc" }}>
  <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center mb-16">
    <h2
      className="text-3xl md:text-4xl font-normal leading-tight mb-4"
      style={{ fontFamily: "'Playfair Display', serif", color: BRAND.blue }}
    >
      The Most Trusted Interior Design Company
      <br />
      in Lagos, Nigeria
    </h2>
    <div className="w-16 h-px mx-auto" style={{ background: BRAND.gold }} />
  </div>

  {/* Marquee track */}
  <div className="relative w-full">
    {/* Fade edges */}
    <div
      className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
      style={{ background: "linear-gradient(to right, #f8f9fc, transparent)" }}
    />
    <div
      className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
      style={{ background: "linear-gradient(to left, #f8f9fc, transparent)" }}
    />

    <div className="flex w-max animate-marquee">
      {[...LOGOS, ...LOGOS].map(({ name, logo }, i) => (
        <div
          key={`${name}-${i}`}
          className="w-32 h-32 md:w-46 md:h-46 flex items-center justify-center  p-6 mx-3 shrink-0 grayscale hover:grayscale-0 transition-colors"
          style={{ borderRadius: "2px" }}
        >
          <img
            src={logo}
            alt={name}
            className="max-w-full max-h-full object-contain"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ── CONSULTATION CTA ── */}
      <section id="contact" className="py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, ${BRAND.blue} 0%, transparent 60%)`,
          }}
        />
        <div className="max-w-5xl mx-auto px-6 lg:px-10 relative text-center">
          <p
            className="text-xs tracking-[0.25em] uppercase font-semibold mb-5"
            style={{ color: BRAND.gold }}
          >
            Begin Your Transformation
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-8"
            style={{ fontFamily: "'Playfair Display', serif", color: BRAND.charcoal }}
          >
            Ready to Build a Space
            <br />
            <em className="not-italic" style={{ color: BRAND.blue }}>
              Worth Remembering?
            </em>
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto mb-12">
            Schedule a complimentary consultation with our lead designers. We&apos;ll listen
            to your vision, assess your space, and outline a clear path forward.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="tel:+2341234567890"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-200"
              style={{ background: BRAND.gold, color: BRAND.white }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#a8821e")}
              onMouseLeave={(e) => (e.currentTarget.style.background = BRAND.gold)}
            >
              <Phone size={15} />
              Call Us Now
            </a>
            <a
              href="mailto:hello@evotdesigns.com"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-semibold tracking-wide border transition-all duration-200"
              style={{ color: BRAND.blue, borderColor: BRAND.blue }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = BRAND.blue;
                e.currentTarget.style.color = BRAND.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = BRAND.blue;
              }}
            >
              <Mail size={15} />
              Send an Enquiry
            </a>
          </div>

          {/* Contact info strip */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone size={14} style={{ color: BRAND.gold }} />
              +234 812 345 6789
            </div>
            <div className="hidden md:block w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <Mail size={14} style={{ color: BRAND.gold }} />
              hello@evotdesigns.com
            </div>
            <div className="hidden md:block w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <MapPin size={14} style={{ color: BRAND.gold }} />
              Victoria Island, Lagos · Abuja
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-12 border-t border-border"
        style={{ background: BRAND.charcoal }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 flex items-center justify-center"
                  style={{ background: BRAND.blue }}
                >
                  <span className="text-white text-xs font-bold">E</span>
                </div>
                <div>
                  <div
                    className="font-bold text-base text-white tracking-tight leading-none"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    EVOT
                  </div>
                  <div
                    className="text-[9px] tracking-[0.18em] uppercase leading-none mt-0.5"
                    style={{ color: BRAND.gold }}
                  >
                    Designs
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                Nigeria&apos;s premier interior design studio, delivering exceptional
                spaces with unmatched craftsmanship since 2012.
              </p>
            </div>

            {/* Links */}
            <div>
              <p
                className="text-xs tracking-[0.15em] uppercase font-semibold mb-4"
                style={{ color: BRAND.gold }}
              >
                Studio
              </p>
              <ul className="space-y-2.5">
                {["Services", "Portfolio", "About Us", "Press", "Careers"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className="text-xs tracking-[0.15em] uppercase font-semibold mb-4"
                style={{ color: BRAND.gold }}
              >
                Contact
              </p>
              <ul className="space-y-2.5 text-sm text-white/50">
                <li>Victoria Island, Lagos</li>
                <li>Wuse II, Abuja</li>
                <li className="pt-1">
                  <a href="tel:+2348123456789" className="hover:text-white transition-colors duration-200">
                    +234 812 345 6789
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@evotdesigns.com" className="hover:text-white transition-colors duration-200">
                    hello@evotdesigns.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            <p className="text-xs text-white/30">
              © 2025 EVOT Designs. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
