import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
  CheckCircle,
  MapPin,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { FaqAccordion } from '@/components/FaqAccordion';
import { MapEmbed } from '@/components/MapEmbed';
import { HolidayNotice } from '@/components/HolidayNotice';
import { SymptomQuiz } from '@/components/SymptomQuiz';
import { SymptomIcon } from '@/components/SymptomIcon';
import { business, home, services, ukk } from '@/data/andino';

const NOISE =
  'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Hieronta ja Kehonhuolto Andino',
  description:
    'Koulutettua hierontaa Kajaanissa. Klassinen hieronta, urheiluhieronta, purentalihashieronta ja intialainen päähieronta. 5+ vuoden kokemus. Varaa aika!',
  telephone: '+358505509799',
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Onnelantie 1',
    postalCode: '87100',
    addressLocality: 'Kajaani',
    addressCountry: 'FI',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '18:00',
    },
  ],
  url: 'https://hierontaandino.fi/',
};

export function Home() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [activePricingTab, setActivePricingTab] = useState(0);

  const reviewItems = home.testimonials.items;
  const visibleReviews = [0, 1, 2].map((offset) => reviewItems[(reviewIndex + offset) % reviewItems.length]);
  const prevReview = () => setReviewIndex((i) => (i === 0 ? reviewItems.length - 1 : i - 1));
  const nextReview = () => setReviewIndex((i) => (i === reviewItems.length - 1 ? 0 : i + 1));

  const pricingTabs = [
    { label: 'Klassinen hieronta', desc: services[0].cardDesc, rows: [
      { duration: '30 min', price: '35 €' },
      { duration: '45 min', price: '50 €' },
      { duration: '60 min', price: '65 €' },
      { duration: '75 min', price: '70 €' },
      { duration: '90 min', price: '85 €' },
    ] },
    { label: 'Urheiluhieronta', desc: services[1].cardDesc, rows: [
      { duration: services[1].sessionInfo.duration, price: services[1].sessionInfo.price },
    ] },
    { label: 'Purentalihashieronta', desc: services[2].cardDesc, rows: [
      { duration: services[2].sessionInfo.duration, price: services[2].sessionInfo.price },
    ] },
    { label: 'Päähieronta', desc: services[3].cardDesc, rows: [
      { duration: services[3].sessionInfo.duration, price: services[3].sessionInfo.price },
    ] },
  ];

  const homeFaqs = [
    ukk.categories[0].questions[0],
    ukk.categories[1].questions[0],
    ukk.categories[2].questions[0],
    ukk.categories[2].questions[4],
  ];

  const heroStats = [
    { value: '5+', label: 'vuotta kokemusta' },
    { value: '4.9/5', label: 'Google-arvosteluissa · 200+ arvostelua' },
    { value: '1000+', label: 'hoidettua asiakasta' },
  ];

  return (
    <div>
      <Helmet>
        <title>Hieronta ja Kehonhuolto Andino | Kajaani</title>
        <meta
          name="description"
          content="Koulutettua hierontaa Kajaanissa. Klassinen hieronta, urheiluhieronta, purentalihashieronta ja intialainen päähieronta. 5+ vuoden kokemus. Varaa aika!"
        />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${home.hero.image})`, filter: 'contrast(1.04)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.72) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: NOISE, backgroundRepeat: 'repeat', backgroundSize: '128px 128px', opacity: 0.03 }}
        />
        <div className="relative z-10 w-full max-w-[800px] mx-auto px-6 md:px-12 flex flex-col items-center text-center py-16 translate-y-5 md:translate-y-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-inter text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60 mb-4"
          >
            {home.hero.label}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-cormorant text-[34px] md:text-[46px] lg:text-[53px] text-white leading-[1.15] mb-5 max-w-[700px]"
          >
            {home.hero.titlePrefix}
            <br />
            <em className="not-italic">{home.hero.titleEm}</em>
            {home.hero.titleSuffix}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-inter text-[13px] md:text-[15px] text-white/70 leading-[1.7] mb-9 max-w-[580px]"
          >
            {home.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-9"
          >
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 rounded-full font-inter text-[15px] font-bold tracking-[0.06em] bg-accent text-white shadow-[0_4px_20px_rgba(193,18,31,0.35)] hover:-translate-y-1 hover:bg-[#A00E18] transition-all duration-300"
            >
              {home.hero.ctaPrimary}
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-inter text-[15px] font-semibold tracking-[0.04em] text-white/80 border border-white/25 hover:border-white/50 hover:text-white transition-all duration-300"
            >
              <Phone size={14} strokeWidth={1.5} />
              {home.hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="flex items-center justify-center gap-3 md:gap-5"
          >
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="text-center px-4 py-4 md:px-6 md:py-5 rounded-[14px]"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <p
                  className="text-[21px] md:text-[24px] font-medium text-white/95 leading-none mb-1.5 flex items-center justify-center gap-1.5"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                  {stat.value === '4.9/5' && (
                    <Star size={14} className="text-[#A08C6A]/60 fill-[#A08C6A]/60 shrink-0" aria-hidden="true" />
                  )}
                </p>
                <p className="font-inter text-[10px] text-white/50 tracking-[0.06em]">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="bg-cream px-6 md:px-12 py-4 border-b border-charcoal/[0.06]">
        <HolidayNotice className="max-w-[920px] mx-auto text-center" />
      </div>

      {/* ═══ FIRST VISIT — light process strip ═══ */}
      <section className="bg-white border-b border-charcoal/[0.06]">
        <div className="max-w-[920px] mx-auto px-6 md:px-12 py-8 md:py-10 text-center">
          <ScrollReveal>
            <p className="font-inter text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E95D49]/70 mb-4">
              {home.firstVisit.label}
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
              {home.firstVisit.items.map((item, i) => {
                return (
                  <div key={item.text} className="flex items-center gap-4 md:gap-0">
                    <div className="flex items-center gap-3 md:px-8">
                      <span className="w-2 h-2 rounded-full bg-[#E95D49]/80 shadow-[0_0_0_3px_rgba(233,93,73,0.10)] shrink-0" aria-hidden="true" />
                      <p className="font-inter text-[14px] md:text-[16px] font-medium text-charcoal/80 tracking-[0.01em] whitespace-nowrap">
                        {item.text}
                      </p>
                    </div>
                    {i < home.firstVisit.items.length - 1 && (
                      <div className="hidden md:block w-px h-6 bg-charcoal/10" />
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ SYMPTOMS ═══ */}
      <section className="bg-kingly py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1060px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.8fr] gap-14 lg:gap-20 items-start">
            <div>
              <ScrollReveal>
                <div className="flex items-center gap-3 mb-6">
                  <span className="block w-8 h-px bg-accent/70" aria-hidden="true" />
                  <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.22em] text-iron/70">
                    {home.symptoms.label}
                  </p>
                </div>
                <h2 className="font-cormorant text-[28px] md:text-[34px] text-charcoal leading-[1.3] mb-5 max-w-[480px]">
                  {home.symptoms.titlePrefix}
                  <em className="not-italic">{home.symptoms.titleEm}</em>
                  {home.symptoms.titleSuffix}
                </h2>
                <p className="font-inter text-[14px] text-iron leading-[1.8] max-w-[400px]">
                  {home.symptoms.paragraph}
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 md:mt-9">
                {home.symptoms.cards.map((card, i) => {
                  return (
                    <ScrollReveal key={card.text} delay={i * 0.05}>
                      <div className="group flex flex-col items-start gap-3 h-full p-4 rounded-xl bg-white shadow-[0_2px_12px_rgba(26,26,26,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                        <div className="w-11 h-11 flex items-center justify-start text-accent opacity-90 transition-opacity duration-250 group-hover:opacity-100">
                          <SymptomIcon name={card.icon} className="w-7 h-7" />
                        </div>
                        <div>
                          <p className="font-inter text-sm font-semibold text-charcoal leading-tight">{card.text}</p>
                          <p className="font-inter text-xs text-iron/80 mt-1">{card.desc}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            <ScrollReveal direction="right">
              <div className="relative overflow-hidden rounded-lg shadow-[0_12px_40px_rgba(26,26,26,0.10)] lg:mt-16 max-w-[420px] lg:max-w-none mx-auto lg:mx-0">
                <img
                  src={home.symptoms.image}
                  alt={home.symptoms.imageAlt}
                  loading="lazy"
                  className="w-full aspect-[5/4] lg:aspect-[4/4.2] object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section id="palvelut" className="bg-cream pt-16 md:pt-20 pb-10 md:pb-12 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <SectionHeading
            eyebrow={home.servicesSection.label}
            title={
              <>
                <em className="not-italic">{home.servicesSection.titleEm}</em>
                {home.servicesSection.titleSuffix}
              </>
            }
            body={home.servicesSection.sub}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
            {services.map((service, i) => (
              <ScrollReveal key={service.slug} delay={(i % 4) * 0.08}>
                <Link
                  to={`/palvelu/${service.slug}`}
                  className="group flex flex-col h-full rounded-[12px] overflow-hidden bg-white border border-charcoal/[0.05] transition-all duration-500 ease-out hover:shadow-[0_16px_48px_rgba(26,26,26,0.10)]"
                >
                  <div className="relative overflow-hidden shrink-0">
                    <img
                      src={service.heroImg}
                      alt={service.title}
                      loading="lazy"
                      style={{ objectPosition: service.imgPosition }}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(61,61,61,0.02) 0%, transparent 40%, rgba(245,240,238,0.15) 100%)',
                        mixBlendMode: 'multiply',
                      }}
                    />
                  </div>
                  <div className="px-6 pt-5 pb-7 flex flex-col flex-1">
                    <h3 className="font-inter font-semibold text-[17px] md:text-[18px] tracking-[0.01em] text-charcoal mb-3">{service.title}</h3>
                    <p className="font-inter text-[13px] text-iron leading-[1.7] mb-6">{service.cardDesc}</p>
                    <span className="inline-flex items-center gap-1.5 font-inter text-[13px] font-semibold text-charcoal/60 group-hover:text-accent transition-colors duration-300 mt-auto">
                      {home.servicesSection.linkText}
                      <ArrowRight size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* ═══ SYMPTOM QUIZ ═══ */}
          <SymptomQuiz />
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="hinnasto" className="bg-white py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <SectionHeading
            eyebrow={home.pricingPreview.label}
            title={
              <>
                {home.pricingPreview.titlePrefix}
                <em className="not-italic">{home.pricingPreview.titleEm}</em>
              </>
            }
            body={home.pricingPreview.note}
            className="mb-8 md:mb-10"
          />

          <ScrollReveal delay={0.1}>
            <div className="flex overflow-x-auto scrollbar-hide gap-2 mb-8 pb-1">
              {pricingTabs.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActivePricingTab(i)}
                  className={`shrink-0 px-4 py-2.5 rounded-lg font-inter text-[13px] font-medium tracking-wide transition-all duration-200 cursor-pointer border ${
                    i === activePricingTab
                      ? 'bg-charcoal text-white border-charcoal shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
                      : 'bg-transparent text-charcoal border-charcoal/20 hover:bg-charcoal/[0.06]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="mb-8">
              <p className="font-inter text-[13px] text-iron mb-4">{pricingTabs[activePricingTab].desc}</p>
              <div className="border-t border-charcoal/[0.1]">
                {pricingTabs[activePricingTab].rows.map((row, ii) => (
                  <div
                    key={ii}
                    className={`flex justify-between items-baseline py-4 ${
                      ii < pricingTabs[activePricingTab].rows.length - 1 ? 'border-b border-charcoal/[0.08]' : ''
                    }`}
                  >
                    <span className="font-inter text-[15px] font-medium text-charcoal">{row.duration}</span>
                    <span className="font-cormorant text-[22px] text-charcoal">{row.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={business.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-10 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-accent text-white shadow-[0_4px_16px_rgba(193,18,31,0.25)] hover:-translate-y-0.5 hover:bg-[#A00E18] transition-all duration-300"
              >
                {home.pricingPreview.main.cta}
              </a>
              <Link
                to="/hinnasto"
                className="inline-flex items-center justify-center gap-1.5 px-8 py-4 rounded-full font-inter text-[14px] font-medium tracking-wide text-charcoal border border-charcoal/20 hover:border-charcoal/40 hover:bg-charcoal/[0.04] transition-all duration-300"
              >
                {home.pricingPreview.linkText}
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ REVIEWS ═══ */}
      <section id="arvostelut" className="relative bg-charcoal pt-20 md:pt-28 pb-14 md:pb-16 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.04) 0%, transparent 55%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: NOISE, backgroundRepeat: 'repeat', backgroundSize: '128px 128px', opacity: 0.02 }}
        />
        <div className="relative max-w-[1200px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-16">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-5">
                {home.testimonials.label}
              </p>
              <h2 className="font-cormorant text-[26px] md:text-[32px] text-white leading-[1.35] mb-6">
                {home.testimonials.titlePrefix}
                <em className="not-italic">{home.testimonials.titleEm}</em>
              </h2>
              <div className="flex items-center justify-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="text-accent fill-accent" />
                ))}
              </div>
              <p className="font-inter text-[14px] text-white/60 leading-[1.7]">
                {home.testimonials.ratingGoogle} ja{' '}
                <a
                  href={business.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 underline underline-offset-4 decoration-white/30 hover:text-white transition-colors duration-300"
                >
                  {home.testimonials.ratingVello}
                </a>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="relative">
              {/* Left arrow */}
              <button
                onClick={prevReview}
                aria-label="Edellinen arvostelu"
                className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-16 w-10 h-10 rounded-full border border-white/10 items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 max-w-[1000px] mx-auto">
                {visibleReviews.map((review, i) => (
                  <div key={`${reviewIndex}-${i}`} className="h-full">
                    <div className="bg-iron rounded-xl p-8 md:p-9 h-full flex flex-col">
                      <div className="flex items-center gap-1 mb-5">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} size={14} className="text-accent fill-accent" />
                        ))}
                      </div>
                      <p className="font-inter text-[14px] text-white/90 leading-[1.75] italic flex-1">
                        &ldquo;{review.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 mt-5 pt-5 border-t border-white/[0.06]">
                        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                          <span className="font-cormorant text-[15px] text-white">{review.author.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-inter text-[14px] font-bold text-white">{review.author}</p>
                          <p className="font-inter text-[11px] text-white/45">{review.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right arrow */}
              <button
                onClick={nextReview}
                aria-label="Seuraava arvostelu"
                className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-16 w-10 h-10 rounded-full border border-white/10 items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>

              {/* Mobile arrows */}
              <div className="flex lg:hidden justify-center gap-3 mt-6">
                <button
                  onClick={prevReview}
                  aria-label="Edellinen arvostelu"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer"
                >
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </button>
                <button
                  onClick={nextReview}
                  aria-label="Seuraava arvostelu"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer"
                >
                  <ChevronRight size={18} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex justify-center mt-10">
                <a
                  href={business.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-inter text-[14px] font-medium tracking-wide text-white/70 hover:text-white transition-colors duration-300"
                >
                  Katso kaikki arvostelut
                  <ArrowRight size={13} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ WHY ANDINO / PRACTITIONER ═══ */}
      <section id="miksi-andino" className="relative bg-charcoal pt-20 md:pt-24 pb-20 md:pb-24 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 25%, rgba(255,255,255,0.04) 0%, transparent 55%)' }}
        />
        <div className="relative max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-16">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 mb-5">
                {home.whyUs.label}
              </p>
              <h2 className="font-cormorant text-[26px] md:text-[32px] text-white leading-[1.2]">
                {home.whyUs.titlePrefix}
                <em className="not-italic">{home.whyUs.titleEm}</em>
                {home.whyUs.titleSuffix}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-[38%_1fr] gap-8 md:gap-14 items-start">
            <ScrollReveal direction="left">
              <div className="relative overflow-hidden rounded-lg mx-auto md:mx-0 max-w-[320px] md:max-w-none">
                <img
                  src={home.whyUs.image}
                  alt={home.whyUs.imageAlt}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-[center_20%]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(180deg, transparent 65%, rgba(26,26,26,0.45) 100%)' }}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <p className="font-cormorant text-[22px] md:text-[24px] text-white mb-2">{business.practitioner}</p>
              <p className="font-inter text-[12px] font-medium text-white/50 tracking-[0.12em] uppercase mb-8">
                Koulutettu hieroja
              </p>
              <div className="font-inter text-[14px] text-white/80 leading-[1.8] mb-8 max-w-[460px] space-y-4">
                {home.whyUs.paragraphs.map((para, pi) => (
                  <p key={pi}>{para}</p>
                ))}
              </div>
              <ul className="flex flex-col gap-3 mb-10">
                {home.whyUs.checklist.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-inter text-[14px] font-medium text-white/85">
                    <CheckCircle size={17} strokeWidth={1.5} className="text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/meista"
                className="inline-flex items-center gap-2 font-inter text-[14px] font-medium text-white/70 hover:text-white transition-colors duration-300"
              >
                {home.whyUs.cta}
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-cream pt-16 md:pt-20 pb-16 md:pb-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <SectionHeading eyebrow={ukk.hero.label} title={ukk.hero.titlePrefix + ukk.hero.titleEm + ukk.hero.titleSuffix} className="mb-12 md:mb-14" />
          <ScrollReveal delay={0.1}>
            <div className="mb-8">
              <FaqAccordion items={homeFaqs.map((f) => ({ question: f.q, answer: f.a }))} />
            </div>
            <div className="text-center">
              <Link
                to="/usein-kysyttya"
                className="inline-flex items-center gap-1.5 font-inter text-[13px] font-medium text-charcoal/60 hover:text-accent transition-colors duration-300"
              >
                Usein kysyttyä
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ FINAL CTA + LOCATION ═══ */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{ backgroundImage: 'url(/images/hero-andino.jpg)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(26,26,26,0.80) 0%, rgba(26,26,26,0.88) 55%, rgba(26,26,26,0.92) 100%)',
          }}
        />
        <div className="relative max-w-[1060px] mx-auto px-6 md:px-12 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">
                VARAA AIKA
              </p>
              <h2 className="font-cormorant text-[30px] md:text-[38px] text-white leading-[1.2] mb-4">
                {home.cta.titlePrefix}
                <em className="not-italic">{home.cta.titleEm}</em>
              </h2>
              <p className="font-inter text-[15px] text-white/75 leading-[1.6] mb-9 max-w-[420px]">
                {home.cta.text}
              </p>
              <div className="flex flex-col items-start gap-4">
                <a
                  href={business.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-inter text-[14px] font-bold tracking-[0.06em] bg-accent text-white shadow-[0_4px_16px_rgba(193,18,31,0.25)] hover:-translate-y-0.5 hover:bg-[#A00E18] transition-all duration-300"
                >
                  {home.cta.ctaPrimary}
                  <ArrowRight size={14} strokeWidth={2} />
                </a>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-inter text-[14px] font-medium tracking-wide text-white border border-white/25 hover:bg-white/[0.08] transition-all duration-300"
                >
                  <Phone size={15} strokeWidth={1.5} />
                  Soita {business.phoneDisplay}
                </a>
                <a
                  href={business.shopifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-inter text-[14px] font-medium tracking-wide text-white border border-white/25 hover:bg-white/[0.08] transition-all duration-300"
                >
                  Siirry verkkokauppaan
                  <ArrowRight size={14} strokeWidth={1.5} />
                </a>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex items-center gap-2 font-inter text-[13px] text-white/60 hover:text-white transition-colors duration-300"
                >
                  {business.email}
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <MapEmbed height={260} className="mb-5 border-white/[0.08]" />
              <div className="rounded-xl bg-black/40 border border-white/[0.06] p-6">
                <p className="font-inter text-[15px] font-semibold text-white mb-3">
                  {home.cta.addressCard.name}
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2.5 font-inter text-[13px] text-white/65">
                    <MapPin size={14} strokeWidth={1.5} className="shrink-0 text-white/45" />
                    {home.cta.addressCard.address}
                  </li>
                  <li>
                    <a
                      href={business.phoneHref}
                      className="flex items-center gap-2.5 font-inter text-[13px] text-white/65 hover:text-white transition-colors"
                    >
                      <Phone size={14} strokeWidth={1.5} className="shrink-0 text-white/45" />
                      {home.cta.addressCard.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
