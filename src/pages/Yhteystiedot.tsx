import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Train, Car, Accessibility, CreditCard } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CTASection } from '@/components/CTASection';
import { MapEmbed } from '@/components/MapEmbed';
import { HolidayNotice } from '@/components/HolidayNotice';
import { yhteystiedot } from '@/data/andino';

const iconMap = { MapPin, Phone, Mail, Train, Car, Accessibility } as const;

export function Yhteystiedot() {
  return (
    <div>
      <Helmet>
        <title>Yhteystiedot | Hieronta ja Kehonhuolto Andino</title>
        <meta
          name="description"
          content="Ota yhteyttä — Hieronta ja Kehonhuolto Andino, Onnelantie 1, 87100 Kajaani. Puhelin 050 550 9799. Aukioloajat ja sijainti."
        />
      </Helmet>

      <PageHero
        eyebrow={yhteystiedot.hero.label}
        title={
          <>
            {yhteystiedot.hero.titlePrefix}
            <em className="not-italic">{yhteystiedot.hero.titleEm}</em>
          </>
        }
        subtitle={yhteystiedot.hero.sub}
      />

      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <ScrollReveal>
              <h2 className="font-cormorant text-[26px] md:text-[30px] text-charcoal leading-[1.2] mb-8">
                {yhteystiedot.contactTitle}
              </h2>
            </ScrollReveal>
            <div className="flex flex-col gap-4 mb-12">
              {yhteystiedot.contactCards.map((card, i) => {
                const Icon = iconMap[card.icon as keyof typeof iconMap];
                return (
                  <ScrollReveal key={card.label} delay={i * 0.08}>
                    <a
                      href={card.href}
                      {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex items-start gap-4 bg-white rounded-xl border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)] group"
                    >
                      <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center shrink-0">
                        <Icon size={18} strokeWidth={1.5} className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-brand mb-1">
                          {card.label}
                        </p>
                        <p className="font-inter text-[15px] font-medium text-charcoal group-hover:text-accent transition-colors">
                          {card.value}
                        </p>
                      </div>
                    </a>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal>
              <h3 className="font-cormorant text-[22px] text-charcoal mb-4 flex items-center gap-2">
                <Clock size={18} strokeWidth={1.5} className="text-accent" />
                {yhteystiedot.hoursTitle}
              </h3>
              <div className="bg-white rounded-xl border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] overflow-hidden">
                {yhteystiedot.hours.map((row, i) => (
                  <div
                    key={row.day}
                    className={`flex items-center justify-between px-5 py-3 ${
                      i !== yhteystiedot.hours.length - 1 ? 'border-b border-charcoal/[0.06]' : ''
                    }`}
                  >
                    <span className="font-inter text-[13px] text-charcoal">{row.day}</span>
                    <span className="font-inter text-[13px] font-medium text-charcoal">{row.time}</span>
                  </div>
                ))}
              </div>
              <HolidayNotice className="mt-4" />
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal direction="right">
              <h2 className="font-cormorant text-[26px] md:text-[30px] text-charcoal leading-[1.2] mb-8">
                {yhteystiedot.locationTitle}
              </h2>
              <MapEmbed height={380} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Arrival info */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading title={yhteystiedot.transportTitle} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {yhteystiedot.transport.map((t, i) => {
              const Icon = iconMap[t.icon as keyof typeof iconMap];
              return (
                <ScrollReveal key={t.title} delay={i * 0.08}>
                  <div className="h-full bg-white rounded-xl p-6 text-center border border-charcoal/[0.05] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                    <Icon size={28} strokeWidth={1.5} className="text-accent mx-auto mb-4" />
                    <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{t.title}</h3>
                    <p className="font-inter text-[13px] text-iron leading-[1.7]">{t.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Payments */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto text-center">
          <ScrollReveal>
            <CreditCard size={32} strokeWidth={1.25} className="text-accent mx-auto mb-5" />
            <h2 className="font-cormorant text-[26px] md:text-[30px] text-charcoal leading-[1.2] mb-4">
              {yhteystiedot.payments.title}
            </h2>
            <p className="font-inter text-[14px] text-iron leading-[1.75] max-w-[480px] mx-auto mb-8">
              {yhteystiedot.payments.text}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {yhteystiedot.payments.pills.map((m) => (
                <span
                  key={m}
                  className="px-5 py-2.5 rounded-full font-inter text-[13px] font-medium text-charcoal bg-cream border border-charcoal/[0.04]"
                >
                  {m}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection headline={yhteystiedot.cta.title} supportText={yhteystiedot.cta.text} ctaLabel={yhteystiedot.cta.ctaPrimary} />
    </div>
  );
}

export default Yhteystiedot;
