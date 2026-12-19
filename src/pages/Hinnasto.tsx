import { Helmet } from 'react-helmet-async';
import { Wallet, Clock, ArrowRight, Shield, Zap, HeartPulse } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CTASection } from '@/components/CTASection';
import { business, hinnasto, services } from '@/data/andino';

const iconMap = { Shield, Zap, HeartPulse } as const;

export function Hinnasto() {
  return (
    <div>
      <Helmet>
        <title>Hinnasto | Hieronta ja Kehonhuolto Andino</title>
        <meta
          name="description"
          content="Hierojan hinnasto Kajaanissa. Klassinen hieronta 30–90 min, 35–85 €. Urheiluhieronta 45–90 min, 50–85 €. Purentalihashieronta 45–60 min, 50–65 €. Päähieronta 30 min, 35 €. Selkeät hinnat — ei piilomaksuja."
        />
      </Helmet>

      <PageHero
        eyebrow={hinnasto.hero.label}
        title={
          <>
            {hinnasto.hero.titlePrefix}
            <em className="not-italic">{hinnasto.hero.titleEm}</em>
          </>
        }
        subtitle={hinnasto.hero.sub}
      />

      {/* Pricing cards */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <ScrollReveal>
            <div className="bg-white rounded-[12px] border border-charcoal/[0.06] shadow-[0_12px_48px_rgba(26,26,26,0.08)] p-8 md:p-12 mb-8 text-center">
              <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-6">
                <Clock size={24} strokeWidth={1.5} className="text-charcoal" />
              </div>
              <h2 className="font-cormorant text-[26px] md:text-[30px] text-charcoal mb-2">{hinnasto.mainCard.title}</h2>
              <p className="font-inter text-[13px] text-muted-brand mb-6">{hinnasto.mainCard.duration}</p>
              <p className="font-cormorant text-[46px] md:text-[54px] leading-none text-charcoal mb-8">{hinnasto.mainCard.price}</p>
              <div className="text-left max-w-[440px] mx-auto mb-8 border-t border-charcoal/[0.1]">
                {hinnasto.mainCard.rows.map((row, i) => (
                  <div
                    key={row.time}
                    className={`flex justify-between items-baseline py-3.5 ${
                      i < hinnasto.mainCard.rows.length - 1 ? 'border-b border-charcoal/[0.06]' : ''
                    }`}
                  >
                    <span className="font-inter text-[14px] text-charcoal">{row.time}</span>
                    <span className="font-cormorant text-[20px] text-charcoal">{row.price}</span>
                  </div>
                ))}
              </div>
              <p className="font-inter text-[13px] text-muted-brand mb-8">{hinnasto.mainCard.note}</p>
              <a
                href={business.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full gap-2 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-accent text-white hover:bg-[#A00E18] transition-colors"
              >
                {hinnasto.mainCard.cta} <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </ScrollReveal>

          {services
            .filter((service) => service.slug === 'urheiluhieronta' || service.slug === 'purentilihashieronta')
            .map((service, i) => (
              <ScrollReveal key={service.slug} delay={(i + 1) * 0.1}>
                <div className="bg-white rounded-[12px] border border-charcoal/[0.06] shadow-[0_12px_48px_rgba(26,26,26,0.08)] p-8 md:p-12 mb-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-6">
                    <Clock size={24} strokeWidth={1.5} className="text-charcoal" />
                  </div>
                  <h2 className="font-cormorant text-[26px] md:text-[30px] text-charcoal mb-2">{service.title}</h2>
                  <p className="font-inter text-[13px] text-muted-brand mb-6">{service.sessionInfo.duration}</p>
                  <p className="font-cormorant text-[46px] md:text-[54px] leading-none text-charcoal mb-8">{service.sessionInfo.price}</p>
                  <p className="font-inter text-[14px] text-iron leading-[1.7] mb-8">{service.subtitle}</p>
                  <a
                    href={business.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full gap-2 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-accent text-white hover:bg-[#A00E18] transition-colors"
                  >
                    {hinnasto.mainCard.cta} <ArrowRight size={14} strokeWidth={1.5} />
                  </a>
                </div>
              </ScrollReveal>
            ))}

          <ScrollReveal delay={0.3}>
            <div className="bg-charcoal rounded-[12px] p-8 md:p-12 text-center text-white">
              <div className="w-14 h-14 rounded-full bg-white/[0.06] flex items-center justify-center mx-auto mb-6">
                <HeartPulse size={24} strokeWidth={1.5} className="text-accent" />
              </div>
              <h2 className="font-cormorant text-[26px] md:text-[30px] mb-2">{hinnasto.secondaryCard.title}</h2>
              <p className="font-inter text-[13px] text-white/50 mb-6">{hinnasto.secondaryCard.duration}</p>
              <p className="font-cormorant text-[46px] md:text-[54px] leading-none mb-8">{hinnasto.secondaryCard.price}</p>
              <p className="font-inter text-[14px] text-white/70 leading-[1.7] mb-8">{hinnasto.secondaryCard.desc}</p>
              <a
                href={business.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full gap-2 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-white text-charcoal hover:bg-[#F5F0EE] transition-colors"
              >
                {hinnasto.secondaryCard.cta} <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefit cards */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {hinnasto.benefitCards.map((card, i) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap];
            return (
              <ScrollReveal key={card.title} delay={i * 0.08}>
                <div className="h-full bg-white rounded-xl p-6 text-center border border-charcoal/[0.05] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                  <Icon size={26} strokeWidth={1.5} className="text-accent mx-auto mb-4" />
                  <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{card.title}</h3>
                  <p className="font-inter text-[13px] text-iron leading-[1.7]">{card.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Payment methods */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[600px] mx-auto">
          <SectionHeading title={hinnasto.paymentsSection.title} className="mb-10" />
          <div className="flex flex-col gap-4">
            {hinnasto.paymentsSection.methods.map((m, i) => (
              <ScrollReveal key={m.name} delay={i * 0.08}>
                <div className="flex items-start gap-4 bg-white rounded-xl border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] p-6">
                  <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center shrink-0">
                    <Wallet size={17} strokeWidth={1.5} className="text-charcoal" />
                  </div>
                  <div>
                    <p className="font-inter text-[14px] font-semibold text-charcoal">{m.name}</p>
                    <p className="font-inter text-[13px] text-iron mt-0.5">{m.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <SectionHeading title={hinnasto.faqTitle} className="mb-10" />
          <ScrollReveal delay={0.1}>
            <FaqAccordion
              items={hinnasto.faq.map((f) => ({
                question: f.q,
                answer: f.q === 'Onko lahjakortteja saatavilla?' ? (
                  <>
                    Kyllä. Lahjakortteja voi ostaa{' '}
                    <a
                      href={business.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline underline-offset-4 hover:text-[#A00E18] transition-colors"
                    >
                      Vellon kautta
                    </a>
                    .
                  </>
                ) : f.a,
              }))}
            />
          </ScrollReveal>
        </div>
      </section>

      <CTASection headline={hinnasto.cta.title} supportText={hinnasto.cta.text} ctaLabel={hinnasto.cta.ctaPrimary} />
    </div>
  );
}

export default Hinnasto;
