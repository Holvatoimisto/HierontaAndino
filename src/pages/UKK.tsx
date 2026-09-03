import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, ArrowRight, HelpCircle, Stethoscope, Calendar, CreditCard, HeartPulse } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PageHero } from '@/components/PageHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { business, ukk } from '@/data/andino';

const iconMap = { Stethoscope, Calendar, CreditCard, HeartPulse } as const;

export function UKK() {
  return (
    <div>
      <Helmet>
        <title>Usein kysyttyä | Hieronta ja Kehonhuolto Andino</title>
        <meta
          name="description"
          content="Vastauksia yleisimpiin kysymyksiin hieronnasta, ajanvarauksesta, hinnoista ja maksutavoista. Hieronta ja Kehonhuolto Andino, Kajaani."
        />
      </Helmet>

      <PageHero
        eyebrow={ukk.hero.label}
        title={
          <>
            {ukk.hero.titlePrefix}
            <em className="not-italic">{ukk.hero.titleEm}</em>
            {ukk.hero.titleSuffix}
          </>
        }
        subtitle={ukk.hero.sub}
      />

      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[720px] mx-auto">
          {ukk.categories.map((cat, catIdx) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap];
            return (
              <div key={cat.title} className="mb-14 last:mb-0">
                <ScrollReveal>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center">
                      <Icon size={17} strokeWidth={1.5} className="text-accent" />
                    </div>
                    <h2 className="font-cormorant text-[24px] md:text-[28px] text-charcoal">{cat.title}</h2>
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={0.05}>
                  <FaqAccordion items={cat.questions.map((f) => ({ question: f.q, answer: f.a }))} />
                </ScrollReveal>
                {catIdx < ukk.categories.length - 1 && <div className="mt-14" />}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto text-center">
          <ScrollReveal>
            <HelpCircle size={40} strokeWidth={1.25} className="text-accent mx-auto mb-6" />
            <h2 className="font-cormorant text-[26px] md:text-[30px] text-charcoal leading-[1.2] mb-4">
              {ukk.bottom.title}
            </h2>
            <p className="font-inter text-[14px] text-iron max-w-[440px] mx-auto mb-8 leading-[1.75]">
              {ukk.bottom.text}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-inter text-[14px] font-bold tracking-[0.06em] bg-charcoal text-white hover:-translate-y-0.5 transition-all duration-300"
              >
                <Phone size={14} strokeWidth={1.5} />
                {ukk.bottom.ctaPhone}
              </a>
              <Link
                to="/yhteystiedot"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-inter text-[14px] font-medium tracking-wide border border-charcoal/20 text-charcoal hover:border-charcoal/40 hover:bg-charcoal/[0.04] transition-all duration-300"
              >
                {ukk.bottom.ctaContact} <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default UKK;
