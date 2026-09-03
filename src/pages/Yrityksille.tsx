import { Helmet } from 'react-helmet-async';
import { ArrowRight, Phone, CheckCircle, Clock, Building2, Briefcase, Construction, Factory, HeartPulse, UtensilsCrossed, Monitor, TrendingDown, Zap, Users, PiggyBank } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { business, yrityksille } from '@/data/andino';

const iconMap = {
  Building2, Briefcase, Construction, Factory, HeartPulse, UtensilsCrossed, Monitor, TrendingDown, Zap, Users, PiggyBank, Clock,
} as const;

export function Yrityksille() {
  return (
    <div>
      <Helmet>
        <title>Yrityksille | Hieronta ja Kehonhuolto Andino</title>
        <meta name="description" content={yrityksille.hero.sub} />
      </Helmet>

      <PageHero
        eyebrow={yrityksille.hero.label}
        title={
          <>
            {yrityksille.hero.titlePrefix}
            <em className="not-italic">{yrityksille.hero.titleEm}</em>
          </>
        }
        subtitle={yrityksille.hero.sub}
        cta={{ label: yrityksille.hero.cta, href: yrityksille.hero.ctaHref }}
      />

      {/* How it works */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading
            eyebrow={yrityksille.howItWorksSection.label}
            title={
              <>
                {yrityksille.howItWorksSection.titlePrefix}
                <em className="not-italic">{yrityksille.howItWorksSection.titleEm}</em>
              </>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {yrityksille.howItWorks.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <ScrollReveal key={item.title} delay={i * 0.08}>
                  <div className="h-full bg-white rounded-xl p-6 text-center border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                    <Icon size={28} strokeWidth={1.5} className="text-accent mx-auto mb-4" />
                    <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{item.title}</h3>
                    <p className="font-inter text-[13px] text-iron leading-[1.7]">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading
            eyebrow={yrityksille.forWhoSection.label}
            title={
              <>
                {yrityksille.forWhoSection.titlePrefix}
                <em className="not-italic">{yrityksille.forWhoSection.titleEm}</em>
                {yrityksille.forWhoSection.titleSuffix}
              </>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {yrityksille.forWho.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <ScrollReveal key={item.title} delay={i * 0.06}>
                  <div className="h-full bg-white rounded-xl p-6 border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                    <Icon size={26} strokeWidth={1.5} className="text-accent mb-4" />
                    <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{item.title}</h3>
                    <p className="font-inter text-[13px] text-iron leading-[1.7]">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading
            eyebrow={yrityksille.benefitsSection.label}
            title={
              <>
                {yrityksille.benefitsSection.titlePrefix}
                <em className="not-italic">{yrityksille.benefitsSection.titleEm}</em>
                {yrityksille.benefitsSection.titleSuffix}
              </>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {yrityksille.benefits.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <ScrollReveal key={item.title} delay={i * 0.08}>
                  <div className="h-full bg-white rounded-xl p-6 text-center border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                    <Icon size={28} strokeWidth={1.5} className="text-accent mx-auto mb-4" />
                    <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{item.title}</h3>
                    <p className="font-inter text-[13px] text-iron leading-[1.7]">{item.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA — dark, charcoal (no photo claims needed) */}
      <section className="relative bg-charcoal py-20 md:py-28 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.05) 0%, transparent 55%)' }}
        />
        <div className="relative max-w-[560px] mx-auto text-center">
          <ScrollReveal>
            <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
              {yrityksille.cta.label}
            </p>
            <h2 className="font-cormorant text-[28px] md:text-[34px] text-white leading-[1.25] mb-4">
              {yrityksille.cta.titlePrefix}
              <em className="not-italic">{yrityksille.cta.titleEm}</em>
            </h2>
            <p className="font-inter text-[14px] text-white/70 leading-[1.75] max-w-[440px] mx-auto mb-8">
              {yrityksille.cta.text}
            </p>
            <ul className="flex flex-col items-center gap-2.5 mb-10">
              {yrityksille.cta.checklist.map((item) => (
                <li key={item} className="flex items-center gap-2.5 font-inter text-[13px] text-white/80">
                  <CheckCircle size={15} strokeWidth={1.5} className="text-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={yrityksille.hero.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-white text-charcoal shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 hover:bg-[#F5F0EE] transition-all duration-300"
              >
                {yrityksille.cta.ctaPrimary} <ArrowRight size={14} strokeWidth={1.5} />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-inter text-[14px] font-medium tracking-wide text-white/85 border border-white/25 hover:border-white/50 hover:text-white transition-all duration-300"
              >
                <Phone size={14} strokeWidth={1.5} />
                {yrityksille.cta.ctaPhone}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default Yrityksille;
