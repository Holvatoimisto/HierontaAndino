import { Helmet } from 'react-helmet-async';
import { Star, Award, Clock, HeartPulse, Shield, Users } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CTASection } from '@/components/CTASection';
import { meista } from '@/data/andino';

const iconMap = { HeartPulse, Shield, Users, Award, Clock, Star } as const;

export function Meista() {
  return (
    <div>
      <Helmet>
        <title>Meistä | Hieronta ja Kehonhuolto Andino</title>
        <meta
          name="description"
          content="Hieronta ja Kehonhuolto Andino on kajaanilainen hieronta-alan ammattilainen, joka auttaa sinua pääsemään eroon kivuista ja jännityksistä."
        />
      </Helmet>

      <PageHero
        eyebrow={meista.hero.label}
        title={
          <>
            {meista.hero.titlePrefix}
            <em className="not-italic">{meista.hero.titleEm}</em>
            {meista.hero.titleSuffix}
          </>
        }
        subtitle={meista.hero.sub}
      />

      {/* Story — template split image/text */}
      <section className="bg-kingly py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="relative overflow-hidden rounded-xl shadow-[0_20px_60px_rgba(26,26,26,0.12)]">
              <img
                src={meista.story.image}
                alt={meista.story.imageAlt}
                loading="lazy"
                className="w-full aspect-[4/3.2] object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(180deg, transparent 70%, rgba(26,26,26,0.3) 100%)' }}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <h2 className="font-cormorant text-[26px] md:text-[32px] text-charcoal leading-[1.25] mb-6">
              {meista.story.title}
            </h2>
            <div className="font-inter text-[14px] text-iron leading-[1.8] space-y-4 max-w-[460px]">
              {meista.story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading title={meista.valuesTitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {meista.values.map((v, i) => {
              const Icon = iconMap[v.icon as keyof typeof iconMap];
              return (
                <ScrollReveal key={v.title} delay={i * 0.08}>
                  <div className="h-full bg-white rounded-xl p-6 text-center border border-charcoal/[0.05] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                    <Icon size={28} strokeWidth={1.5} className="text-accent mx-auto mb-4" />
                    <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{v.title}</h3>
                    <p className="font-inter text-[13px] text-iron leading-[1.7]">{v.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach — numbered steps */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading title={meista.approachTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {meista.approach.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 0.08}>
                <div className="h-full bg-white rounded-xl p-6 border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,26,26,0.08)]">
                  <span className="w-10 h-10 rounded-full bg-charcoal flex items-center justify-center font-cormorant text-[15px] text-white mb-4">
                    {step.num}
                  </span>
                  <h3 className="font-cormorant text-[20px] text-charcoal mb-2">{step.title}</h3>
                  <p className="font-inter text-[13px] text-iron leading-[1.7]">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline — dark */}
      <section className="bg-charcoal py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[720px] mx-auto">
          <SectionHeading title={meista.timelineTitle} dark />
          <div className="flex flex-col">
            {meista.timeline.map((m, i) => (
              <ScrollReveal key={m.year} delay={i * 0.05}>
                <div className="flex items-start gap-5 md:gap-8 py-5 border-t border-white/[0.07] last:border-b">
                  <span className="w-14 shrink-0 text-right font-cormorant text-[22px] text-accent leading-[1.2]">
                    {m.year}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-accent mt-2.5 shrink-0" />
                  <p className="font-inter text-[14px] text-white/75 leading-[1.7]">{m.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {meista.stats.map((s, i) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <ScrollReveal key={s.label} delay={i * 0.08}>
                <div className="bg-white rounded-xl p-6 text-center border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)]">
                  <Icon size={24} strokeWidth={1.5} className="text-accent mx-auto mb-3" />
                  <p className="font-cormorant text-[32px] text-charcoal leading-none mb-1.5">{s.num}</p>
                  <p className="font-inter text-[12px] text-iron">{s.label}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading title={meista.testimonialsTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {meista.testimonials.map((t, i) => (
              <ScrollReveal key={t.author} delay={i * 0.06}>
                <div className="h-full bg-white rounded-xl p-7 border border-charcoal/[0.05] shadow-[0_2px_12px_rgba(26,26,26,0.05)] flex flex-col">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={13} className="text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="font-inter text-[14px] text-charcoal leading-[1.75] italic flex-1 mb-5">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-charcoal/[0.06]">
                    <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center">
                      <span className="font-cormorant text-[14px] text-white">{t.author.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-inter text-[13px] font-bold text-charcoal">{t.author}</p>
                      <p className="font-inter text-[11px] text-muted-brand">{t.location}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline={
          <>
            {meista.cta.titlePrefix}
            <em className="not-italic">{meista.cta.titleEm}</em>
          </>
        }
        supportText={meista.cta.text}
        ctaLabel={meista.cta.ctaPrimary}
        secondaryLink={{ label: meista.cta.ctaContact, href: '/yhteystiedot' }}
      />
    </div>
  );
}

export default Meista;
