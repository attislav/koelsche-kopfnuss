"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Wine,
  Coffee,
  Gift,
  MapPin,
  Instagram,
  Facebook,
  Phone,
  Mail,
  Star,
  Droplets,
  Flame,
  ChevronDown,
  Menu,
  X,
  ShoppingCart,
  Heart,
  Sparkles,
  GlassWater,
  CandyCane,
  ExternalLink,
  Clock,
  Award,
  Leaf,
  Newspaper,
  User,
  Quote,
} from "lucide-react";

/* ───────────────────── Nav ───────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const links = [
    { label: "Über uns", href: "#ueber-uns" },
    { label: "David Beil", href: "#david-beil" },
    { label: "Produkt", href: "#produkt" },
    { label: "Genuss", href: "#genuss" },
    { label: "Sortiment", href: "#sortiment" },
    { label: "Kontakt", href: "#kontakt" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md shadow-lg shadow-black/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-3"
        >
          <Image
            src="/images/logo-kopfnuss-einzigundartig.jpg"
            alt="Kölsche Kopfnuss Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span
            className="text-[#D4A44C] text-xl font-bold tracking-wider"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Kölsche Kopfnuss
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-gray-300 hover:text-[#D4A44C] transition-colors duration-300 tracking-wide uppercase"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://koelschekopfnuss.de/shop"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 bg-[#D4A44C] text-[#0A0A0A] px-5 py-2 text-sm font-semibold rounded hover:bg-[#E8C878] transition-colors duration-300 flex items-center gap-2"
          >
            <ShoppingCart size={16} /> Shop
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-[#D4A44C]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0A0A]/98 backdrop-blur-md border-t border-[#D4A44C]/20 px-6 pb-6 pt-4 space-y-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block text-gray-300 hover:text-[#D4A44C] transition-colors tracking-wide uppercase text-sm"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://koelschekopfnuss.de/shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D4A44C] text-[#0A0A0A] px-5 py-2 text-sm font-semibold rounded hover:bg-[#E8C878] transition-colors"
          >
            <ShoppingCart size={16} /> Shop
          </a>
        </div>
      )}
    </nav>
  );
}

/* ───────────────────── Decorative divider ───────────────────── */
function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4A44C]/60" />
      <Sparkles size={14} className="text-[#D4A44C]/60" />
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4A44C]/60" />
    </div>
  );
}

/* ───────────────────── Section heading ───────────────────── */
function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <h2
        className="text-4xl md:text-5xl font-bold text-white mb-4"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#D4A44C] text-lg tracking-wide">{subtitle}</p>
      )}
      <div className="mt-6 mx-auto w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D4A44C] to-transparent" />
    </div>
  );
}

/* ───────────────────── 1. Hero ───────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/lifestyle-koelsche-kopfnuss-2.jpg"
        alt="Kölsche Kopfnuss Flasche mit Haselnüssen in atmosphärischer Beleuchtung"
        fill
        className="object-cover"
        priority
        quality={90}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#D4A44C10_0%,_transparent_70%)]" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Image
            src="/images/logo-kopfnuss-einzigundartig.jpg"
            alt="Kölsche Kopfnuss — Einzig und Artig"
            width={120}
            height={120}
            className="rounded-full shadow-2xl shadow-black/50 ring-2 ring-[#D4A44C]/30"
          />
        </div>

        {/* Overline */}
        <p className="text-[#D4A44C]/80 tracking-[0.3em] uppercase text-xs md:text-sm mb-6">
          Haselnuss-Spirituose aus Köln
        </p>

        {/* Title */}
        <h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-[0.95] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Kölsche
          <br />
          <span className="text-[#D4A44C]">Kopfnuss</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-300 mb-3 italic">
          &bdquo;Voll auf die Nuss&ldquo;
        </p>
        <p
          className="text-base md:text-lg text-[#D4A44C]/70 mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          för e Jeföhl wie doheim
        </p>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm text-gray-300">
          <span className="flex items-center gap-1.5 border border-[#D4A44C]/30 bg-black/30 backdrop-blur-sm rounded-full px-4 py-1.5">
            <Flame size={14} className="text-[#D4A44C]" /> 40% vol
          </span>
          <span className="flex items-center gap-1.5 border border-[#D4A44C]/30 bg-black/30 backdrop-blur-sm rounded-full px-4 py-1.5">
            <Leaf size={14} className="text-[#D4A44C]" /> Natürliche Zutaten
          </span>
          <span className="flex items-center gap-1.5 border border-[#D4A44C]/30 bg-black/30 backdrop-blur-sm rounded-full px-4 py-1.5">
            <MapPin size={14} className="text-[#D4A44C]" /> Köln / Pulheim
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://koelschekopfnuss.de/shop"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4A44C] text-[#0A0A0A] px-8 py-3.5 text-base font-bold rounded hover:bg-[#E8C878] transition-all duration-300 hover:shadow-lg hover:shadow-[#D4A44C]/20 flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} /> Jetzt bestellen
          </a>
          <a
            href="#ueber-uns"
            className="border border-[#D4A44C]/40 text-[#D4A44C] px-8 py-3.5 text-base font-semibold rounded hover:bg-[#D4A44C]/10 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            Mehr erfahren <ChevronDown size={18} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={24} className="text-[#D4A44C]/40" />
      </div>
    </section>
  );
}

/* ───────────────────── 2. Über uns ───────────────────── */
function UeberUns() {
  return (
    <section id="ueber-uns" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Unsere Geschichte"
          subtitle="Aus Leidenschaft geboren"
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-[#D4A44C]/10">
              <Image
                src="/images/lifestyle-koelsche-kopfnuss.jpg"
                alt="Kölsche Kopfnuss Lifestyle — Premium Haselnuss-Spirituose"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative corner accents */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-[#D4A44C]/30 rounded-tl-lg" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-[#D4A44C]/30 rounded-br-lg" />
          </div>

          {/* Text */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Es war ein kalter Abend auf dem{" "}
              <span className="text-[#D4A44C] font-medium">
                Kölner Weihnachtsmarkt
              </span>
              , als David Beil die Idee kam: Warum gibt es keinen
              wirklich guten Haselnussgeist aus der Region? Einen, der
              nach echten gerösteten Haselnüssen schmeckt — ohne
              künstliche Aromen und ohne übermäßigen Zucker?
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Aus dieser Idee wurde Überzeugung, aus Überzeugung
              Leidenschaft. Gemeinsam mit einem{" "}
              <span className="text-[#D4A44C] font-medium">
                regionalen Brennmeister
              </span>{" "}
              aus dem Kölner Umland begann David, an der perfekten
              Rezeptur zu feilen — immer und immer wieder, bis jeder
              Schluck genau richtig war.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Seit{" "}
              <span className="text-[#D4A44C] font-medium">2015</span>{" "}
              steht die Kölsche Kopfnuss für kompromisslose Qualität in
              Kleinauflagen: ein feines Weizendestillat, geröstete
              Haselnüsse und ein Hauch Karamell — mehr braucht es
              nicht.
            </p>

            <GoldDivider />

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { icon: Clock, label: "Seit 2015", sub: "Tradition" },
                { icon: Award, label: "Kleinauflagen", sub: "Qualität" },
                { icon: Heart, label: "Handgemacht", sub: "Leidenschaft" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-[#D4A44C]/10 flex items-center justify-center">
                    <item.icon size={20} className="text-[#D4A44C]" />
                  </div>
                  <p className="text-white text-sm font-medium">
                    {item.label}
                  </p>
                  <p className="text-gray-500 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 2b. David Beil ───────────────────── */
function DavidBeil() {
  return (
    <section id="david-beil" className="py-24 md:py-32 bg-[#141414] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4A44C]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          title="David Beil"
          subtitle="Der Kopf hinter der Kopfnuss"
        />

        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
          {/* David's photo - 2 cols */}
          <div className="md:col-span-2">
            <div className="relative">
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-[#D4A44C]/20 shadow-2xl shadow-black/40">
                <Image
                  src="/images/david-beil.jpg"
                  alt="David Beil — Gründer der Kölsche Kopfnuss, auf dem Weihnachtsmarkt"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <p
                  className="text-[#D4A44C] text-xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  David Beil
                </p>
                <p className="text-gray-300 text-sm">Gründer & Inhaber seit 2015</p>
              </div>
            </div>

            {/* Quick facts below photo */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-[#D4A44C] shrink-0" />
                <span className="text-gray-400">Pulheim bei Köln</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock size={16} className="text-[#D4A44C] shrink-0" />
                <span className="text-gray-400">Ein-Mann-Betrieb seit 2015</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Heart size={16} className="text-[#D4A44C] shrink-0" />
                <span className="text-gray-400">Herz, Seele & Köpfchen</span>
              </div>
            </div>
          </div>

          {/* David's story - 3 cols */}
          <div className="md:col-span-3 space-y-6">
            {/* Quote */}
            <div className="bg-[#0A0A0A] border-l-4 border-[#D4A44C] rounded-r-lg p-6 mb-8">
              <Quote size={24} className="text-[#D4A44C]/40 mb-2" />
              <p
                className="text-gray-200 text-lg italic leading-relaxed"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Die Idee zur Kölschen Kopfnuss wurde an einem lebhaften Abend in meiner Lieblingskneipe geboren — in einem der lebendigsten Veedel Kölns.
              </p>
              <p className="text-[#D4A44C] text-sm mt-3 font-medium">— David Beil</p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              David Beil ist ein junger Unternehmer aus{" "}
              <span className="text-[#D4A44C] font-medium">Pulheim bei Köln</span>,
              der seit 2015 als Ein-Mann-Betrieb die Kölsche Kopfnuss produziert und
              vertreibt. Was als spontane Idee begann, wurde schnell zu einer Berufung:
              Er wollte eine Spirituose schaffen, die echtes{" "}
              <span className="text-[#D4A44C] font-medium">Kölsch Lebensgefühl</span>{" "}
              verkörpert — authentisch, ehrlich und mit Charakter.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              Seinen Start machte David auf dem{" "}
              <span className="text-[#D4A44C] font-medium">
                Weihnachtsmarkt am Rheinauhafen
              </span>{" "}
              und am{" "}
              <span className="text-[#D4A44C] font-medium">Schokoladenmuseum</span>{" "}
              in Köln. Neben der Kopfnuss bot er dort auch sein{" "}
              <span className="text-[#D4A44C] font-medium">&bdquo;Kölsches Handbrot&ldquo;</span>{" "}
              an — ein Kräuterteig mit Champignons oder Gouda und Speck, der schnell
              zum Publikumsliebling wurde.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              Doch die Kölsche Kopfnuss war von Anfang an sein Herzstück. David steckte{" "}
              <span className="text-[#D4A44C] font-medium">Herz, Seele und Köpfchen</span>{" "}
              in die Entwicklung. Er arbeitet ausschließlich mit{" "}
              <span className="text-[#D4A44C] font-medium">deutschen Produzenten</span>{" "}
              zusammen und fertigt jede Charge in kleinen Auflagen mit einem regionalen
              Brennmeister — Qualität statt Quantität, ohne Kompromisse.
            </p>

            <GoldDivider />

            {/* Press mentions */}
            <div className="bg-[#0A0A0A] border border-[#D4A44C]/10 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Newspaper size={18} className="text-[#D4A44C]" />
                <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                  Bekannt aus der Presse
                </h4>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    name: "Kölner Stadt-Anzeiger",
                    year: "2015",
                    desc: "Porträt über den jungen Gründer aus Pulheim",
                  },
                  {
                    name: "Kölnische Rundschau",
                    year: "",
                    desc: "Bericht über die Haselnuss-Spirituose aus Köln",
                  },
                  {
                    name: "Bringsl",
                    year: "",
                    desc: "Produzenten-Porträt über Kölsche Kopfnuss",
                  },
                ].map((press) => (
                  <div
                    key={press.name}
                    className="bg-[#141414] border border-[#D4A44C]/10 rounded p-4"
                  >
                    <p className="text-[#D4A44C] font-semibold text-sm mb-1">
                      {press.name}
                      {press.year && (
                        <span className="text-gray-500 font-normal ml-1">
                          ({press.year})
                        </span>
                      )}
                    </p>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      {press.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {[
                { icon: Award, label: "Kleine Batches", sub: "Qualität first" },
                { icon: MapPin, label: "100% Regional", sub: "Deutsche Produzenten" },
                { icon: Leaf, label: "Natürlich", sub: "Keine Zusätze" },
                { icon: User, label: "Ein-Mann-Betrieb", sub: "Persönlich & echt" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-[#D4A44C]/10 flex items-center justify-center">
                    <item.icon size={20} className="text-[#D4A44C]" />
                  </div>
                  <p className="text-white text-xs font-medium">{item.label}</p>
                  <p className="text-gray-500 text-xs">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 3. Das Produkt ───────────────────── */
function Produkt() {
  const features = [
    {
      icon: Droplets,
      title: "Weizendestillat",
      desc: "Feines Weizendestillat als edle Basis — mild und rein im Charakter.",
    },
    {
      icon: Flame,
      title: "Geröstete Haselnüsse",
      desc: "Sorgfältig geröstete Haselnüsse verleihen den unverwechselbaren, nussig-warmen Geschmack.",
    },
    {
      icon: Star,
      title: "Karamell & Nougat",
      desc: "Zarte Karamell- und Nougat-Noten runden das Geschmackserlebnis harmonisch ab.",
    },
    {
      icon: Leaf,
      title: "Weniger Zucker",
      desc: "Deutlich weniger Zucker als vergleichbare Haselnussliköre — der pure Geschmack zählt.",
    },
  ];

  return (
    <section
      id="produkt"
      className="py-24 md:py-32 bg-[#1A1A1A] relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A44C]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          title="Das Produkt"
          subtitle="40% vol — Haselnuss-Spirituose"
        />

        {/* Product hero: bottle + description */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Bottle image */}
          <div className="flex justify-center">
            <div className="relative w-64 md:w-80">
              <Image
                src="/images/bottle-500ml-leniundhans.png"
                alt="Kölsche Kopfnuss 500ml Flasche — Premium Haselnuss-Spirituose"
                width={400}
                height={600}
                className="drop-shadow-[0_20px_40px_rgba(212,164,76,0.15)]"
                priority
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Die Kölsche Kopfnuss verbindet feinstes Weizendestillat mit
              dem intensiven Aroma gerösteter Haselnüsse. Noten von{" "}
              <span className="text-[#D4A44C]">Schokolade</span>,{" "}
              <span className="text-[#D4A44C]">Nougat</span> und{" "}
              <span className="text-[#D4A44C]">Karamell</span> sorgen für
              ein unvergleichliches Geschmackserlebnis.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Hergestellt in Kleinauflagen mit ausschließlich natürlichen
              Zutaten — aus Köln, für die Welt. Jede Flasche wird mit Sorgfalt
              und Leidenschaft von Hand abgefüllt.
            </p>

            {/* Tasting notes inline */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "Geröstete Haselnuss",
                "Schokolade",
                "Nougat",
                "Karamell",
                "Vanille",
              ].map((tag) => (
                <span
                  key={tag}
                  className="border border-[#D4A44C]/30 text-[#D4A44C] text-sm px-4 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-[#141414] border border-[#D4A44C]/10 rounded-lg p-6 hover:border-[#D4A44C]/30 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-lg bg-[#D4A44C]/10 flex items-center justify-center mb-5 group-hover:bg-[#D4A44C]/20 transition-colors duration-500">
                <f.icon
                  size={26}
                  className="text-[#D4A44C]"
                />
              </div>
              <h3
                className="text-white text-lg font-semibold mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {f.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tasting note bar */}
        <div className="mt-16 bg-[#0A0A0A] border border-[#D4A44C]/15 rounded-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-white text-xl font-semibold mb-1"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Geschmacksprofil
            </h3>
            <p className="text-gray-400 text-sm">
              Komplex, warm und unvergesslich
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {["Nussig-warm", "Samtig-weich", "Karamell-süß", "Vollmundig", "Langanhaltend"].map((tag) => (
              <span
                key={tag}
                className="bg-[#D4A44C]/10 text-[#D4A44C] text-sm px-4 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 4. Genuss ───────────────────── */
function Genuss() {
  const recipes = [
    {
      icon: GlassWater,
      title: "Pur & gekühlt",
      desc: "Am besten gut gekühlt aus dem Eisfach genießen. Die Aromen entfalten sich am schönsten bei niedriger Temperatur.",
      tip: "Tipp: 2 Stunden vorher ins Eisfach",
    },
    {
      icon: Coffee,
      title: "Im Kaffee",
      desc: "Ein Schuss Kölsche Kopfnuss verwandelt jeden Kaffee in ein luxuriöses Haselnuss-Erlebnis. Perfekt nach dem Essen.",
      tip: "Tipp: 2cl auf einen doppelten Espresso",
    },
    {
      icon: Wine,
      title: "Kölsche Melange",
      desc: "Kölsche Kopfnuss mit heißer Schokolade und einem Hauch Sahne — der ultimative Winterdrink aus dem Rheinland.",
      tip: "Tipp: Mit Kakaopulver bestäuben",
    },
    {
      icon: Droplets,
      title: "Kölscher Caipi",
      desc: "Crushed Ice, frische Limette, brauner Zucker und Kölsche Kopfnuss — die rheinische Interpretation des Klassikers.",
      tip: "Tipp: Mit Minze garnieren",
    },
  ];

  return (
    <section id="genuss" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Genuss-Momente"
          subtitle="Vier Wege zum perfekten Erlebnis"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {recipes.map((r, i) => (
            <div
              key={r.title}
              className="bg-[#1A1A1A] border border-[#D4A44C]/10 rounded-lg p-8 hover:border-[#D4A44C]/25 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Number accent */}
              <span className="absolute top-4 right-6 text-6xl font-black text-[#D4A44C]/5 group-hover:text-[#D4A44C]/10 transition-colors duration-500" style={{ fontFamily: "'Playfair Display', serif" }}>
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="flex items-start gap-5 relative z-10">
                <div className="shrink-0 w-14 h-14 rounded-full bg-[#D4A44C]/10 flex items-center justify-center group-hover:bg-[#D4A44C]/20 transition-colors duration-500">
                  <r.icon size={26} className="text-[#D4A44C]" />
                </div>
                <div>
                  <h3
                    className="text-white text-xl font-semibold mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {r.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-3">
                    {r.desc}
                  </p>
                  <p className="text-[#D4A44C]/70 text-sm italic">
                    {r.tip}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 5. Sortiment ───────────────────── */
function Sortiment() {
  const products = [
    {
      name: "Mini",
      size: "40 ml",
      price: "4,95 €",
      desc: "Der perfekte Probierer. Ideal als Mitbringsel oder zum Kennenlernen.",
      image: "/images/bottle-40ml-mini.png",
      highlight: false,
    },
    {
      name: "Klassik",
      size: "200 ml",
      price: "14,95 €",
      desc: "Die beliebte Größe für den persönlichen Genuss zu Hause.",
      image: "/images/bottle-200ml.jpg",
      highlight: false,
    },
    {
      name: "Große Nuss",
      size: "500 ml",
      price: "24,95 €",
      desc: "Für wahre Liebhaber und gesellige Abende. Unser Bestseller.",
      image: "/images/bottle-500ml-rheinspirits.jpg",
      highlight: true,
    },
  ];

  const extras = [
    {
      name: "Kamelle",
      desc: "Haselnuss-Bonbons mit Kölsche Kopfnuss Geschmack — perfekt als Mitbringsel.",
      icon: CandyCane,
      image: "/images/kamelle.jpg",
    },
    {
      name: "Geschenkset",
      desc: "Flasche, Shotgläser und mehr — liebevoll verpackt für besondere Anlässe.",
      icon: Gift,
      image: "/images/geschenkset.jpg",
    },
  ];

  return (
    <section
      id="sortiment"
      className="py-24 md:py-32 bg-[#1A1A1A] relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4A44C]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading title="Sortiment" subtitle="Für jeden Anlass" />

        {/* Main products */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {products.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-lg p-8 text-center transition-all duration-500 group ${
                p.highlight
                  ? "bg-gradient-to-b from-[#D4A44C]/15 to-[#141414] border-2 border-[#D4A44C]/40 scale-[1.02]"
                  : "bg-[#141414] border border-[#D4A44C]/10 hover:border-[#D4A44C]/25"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4A44C] text-[#0A0A0A] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Bestseller
                </div>
              )}

              {/* Product image */}
              <div className="relative w-full h-48 mb-6 flex items-center justify-center">
                <Image
                  src={p.image}
                  alt={`Kölsche Kopfnuss ${p.name} — ${p.size}`}
                  width={160}
                  height={192}
                  className="object-contain max-h-48 group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h3
                className="text-white text-2xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {p.name}
              </h3>
              <p className="text-[#D4A44C] text-sm mb-4">{p.size}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {p.desc}
              </p>

              <p
                className="text-3xl font-bold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {p.price}
              </p>

              <a
                href="https://koelschekopfnuss.de/shop"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded font-semibold text-sm transition-all duration-300 ${
                  p.highlight
                    ? "bg-[#D4A44C] text-[#0A0A0A] hover:bg-[#E8C878] hover:shadow-lg hover:shadow-[#D4A44C]/20"
                    : "border border-[#D4A44C]/40 text-[#D4A44C] hover:bg-[#D4A44C]/10"
                }`}
              >
                <ShoppingCart size={16} /> Bestellen
              </a>
            </div>
          ))}
        </div>

        {/* Extras */}
        <div className="grid md:grid-cols-2 gap-8">
          {extras.map((e) => (
            <div
              key={e.name}
              className="bg-[#141414] border border-[#D4A44C]/10 rounded-lg overflow-hidden hover:border-[#D4A44C]/25 transition-all duration-500 group"
            >
              {/* Extra image */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={e.image}
                  alt={`Kölsche Kopfnuss ${e.name}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" />
              </div>
              <div className="p-6 flex items-start gap-5">
                <div className="shrink-0 w-14 h-14 rounded-lg bg-[#D4A44C]/10 flex items-center justify-center group-hover:bg-[#D4A44C]/20 transition-colors duration-500">
                  <e.icon size={28} className="text-[#D4A44C]" />
                </div>
                <div>
                  <h3
                    className="text-white text-lg font-semibold mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {e.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {e.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Händler note */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            Auch erhältlich bei{" "}
            <span className="text-[#D4A44C]">
              vielen lokalen Händlern in Köln
            </span>{" "}
            — frag in deinem Lieblingsladen nach!
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 6. Kontakt / Footer ───────────────────── */
function Footer() {
  return (
    <footer id="kontakt" className="bg-[#0A0A0A] border-t border-[#D4A44C]/10">
      {/* Upper footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo-kopfnuss-einzigundartig.jpg"
                alt="Kölsche Kopfnuss Logo"
                width={36}
                height={36}
                className="rounded-full"
              />
              <h3
                className="text-[#D4A44C] text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Kölsche Kopfnuss
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium Haselnuss-Spirituose aus Köln. Handgemacht in
              Kleinauflagen seit 2015 — mit Leidenschaft und
              ausschließlich natürlichen Zutaten.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/koelschekopfnuss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#D4A44C]/10 flex items-center justify-center text-[#D4A44C] hover:bg-[#D4A44C]/20 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/koelschekopfnuss"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#D4A44C]/10 flex items-center justify-center text-[#D4A44C] hover:bg-[#D4A44C]/20 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">
              Kontakt
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-[#D4A44C] shrink-0" />
                Pulheim bei Köln
              </li>
              <li>
                <a
                  href="mailto:info@koelschekopfnuss.de"
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#D4A44C] transition-colors duration-300"
                >
                  <Mail size={16} className="text-[#D4A44C] shrink-0" />
                  info@koelschekopfnuss.de
                </a>
              </li>
              <li>
                <a
                  href="https://koelschekopfnuss.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#D4A44C] transition-colors duration-300"
                >
                  <ExternalLink size={16} className="text-[#D4A44C] shrink-0" />
                  koelschekopfnuss.de
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">
              Entdecken
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Über uns", href: "#ueber-uns" },
                { label: "David Beil", href: "#david-beil" },
                { label: "Das Produkt", href: "#produkt" },
                { label: "Genuss-Tipps", href: "#genuss" },
                { label: "Sortiment", href: "#sortiment" },
                {
                  label: "Online-Shop",
                  href: "https://koelschekopfnuss.de/shop",
                  external: true,
                },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-gray-400 text-sm hover:text-[#D4A44C] transition-colors duration-300 flex items-center gap-1"
                  >
                    {link.label}
                    {link.external && (
                      <ExternalLink size={12} className="opacity-50" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#D4A44C]/10 py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Kölsche Kopfnuss — David Beil.
            Alle Rechte vorbehalten.
          </p>
          <p>
            Genieße verantwortungsvoll. Ab 18 Jahren.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────── Main Page ───────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <UeberUns />
        <DavidBeil />
        <Produkt />
        <Genuss />
        <Sortiment />
      </main>
      <Footer />
    </>
  );
}
