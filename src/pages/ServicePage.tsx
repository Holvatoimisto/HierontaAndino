import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Phone, CheckCircle, Clock, Euro, HeartPulse, Stethoscope } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PageHero } from '@/components/PageHero';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CTASection } from '@/components/CTASection';
import { business, services } from '@/data/andino';

export function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/" replace />;

  return (
    <div>
      <Helmet>
        <title>{`${service.title} | Hieronta ja Kehonhuolto Andino`}</title>
        <meta name="description" content={service.cardDesc} />
      </Helmet>

      <PageHero eyebrow="PALVELU" title={service.title} subtitle={service.subtitle} image={service.heroImg} imagePosition={service.imgPosition} />

      <section className="bg-kingly py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
          {/* Main column */}
          <div>
            <ScrollReveal>
              <div className="font-inter text-[15px] text-charcoal leading-[1.8] whitespace-pre-line mb-12 max-w-[560px]">
                {service.overview}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-cormorant text-[24px] md:text-[28px] text-charcoal leading-[1.2] mb-6">
                Mikä on {service.title.toLowerCase()}?
              </h2>
              <div className="font-inter text-[14px] text-iron leading-[1.8] whitespace-pre-line mb-12 max-w-[560px]">
                {service.whatIs}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-cormorant text-[24px] md:text-[28px] text-charcoal leading-[1.2] mb-6">
                Kuinka hoito etenee
              </h2>
              <div className="flex flex-col gap-4 mb-12">
                {service.howItWorks.map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-charcoal flex items-center justify-center font-cormorant text-[15px] text-white shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-inter text-[14px] text-charcoal pt-1.5 leading-[1.6]">{step}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-cormorant text-[24px] md:text-[28px] text-charcoal leading-[1.2] mb-6">Hyödyt</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12">
                {service.benefits.map((b) => (
                  <span key={b} className="flex items-center gap-3 font-inter text-[14px] font-medium text-charcoal">
                    <CheckCircle size={17} strokeWidth={1.5} className="text-accent shrink-0" />
                    {b}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-cormorant text-[24px] md:text-[28px] text-charcoal leading-[1.2] mb-6">
                Usein kysyttyä
              </h2>
              <FaqAccordion items={service.faq.map((f) => ({ question: f.q, answer: f.a }))} />
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <ScrollReveal direction="right">
              <div className="bg-charcoal rounded-[12px] p-8 text-white">
                <h3 className="font-cormorant text-[22px] mb-6">Hoitotiedot</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <Clock size={18} strokeWidth={1.5} className="text-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="font-inter text-[12px] text-white/50">Kesto</p>
                      <p className="font-inter text-[14px] font-medium">{service.sessionInfo.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Euro size={18} strokeWidth={1.5} className="text-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="font-inter text-[12px] text-white/50">Hinta</p>
                      <p className="font-inter text-[14px] font-medium">{service.sessionInfo.price}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Stethoscope size={18} strokeWidth={1.5} className="text-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="font-inter text-[12px] text-white/50">Sisältää</p>
                      <p className="font-inter text-[14px] font-medium">{service.sessionInfo.includes}</p>
                    </div>
                  </div>
                </div>
                <div className="h-px bg-white/[0.12] my-6" />
                <p className="font-inter text-[12px] text-white/50 mb-3">Maksutavat</p>
                <div className="flex flex-wrap gap-2">
                  {business.paymentMethods.map((m) => (
                    <span key={m} className="px-3 py-1 rounded-full font-inter text-[11px] font-medium text-charcoal bg-[#F5F0EE]">
                      {m}
                    </span>
                  ))}
                </div>
                <a
                  href={business.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full gap-2 mt-6 px-6 py-3.5 rounded-full font-inter text-[13px] font-bold tracking-[0.06em] bg-accent text-white hover:bg-[#A00E18] transition-colors"
                >
                  Varaa aika <ArrowRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1}>
              <div className="bg-white rounded-[12px] p-8 border border-charcoal/[0.06]">
                <h3 className="font-cormorant text-[20px] text-charcoal mb-4 flex items-center gap-2">
                  <HeartPulse size={18} strokeWidth={1.5} className="text-accent" />
                  Hoidan mm.
                </h3>
                <div className="flex flex-col gap-2">
                  {service.conditions.map((c) => (
                    <span key={c} className="flex items-center gap-2 font-inter text-[13px] text-iron">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.15}>
              <div className="bg-cream rounded-[12px] p-6">
                <p className="font-inter text-[13px] font-semibold text-charcoal mb-3">Kysyttävää ajanvarauksesta?</p>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center gap-2 font-inter text-[14px] font-semibold text-charcoal hover:text-accent transition-colors"
                >
                  <Phone size={15} strokeWidth={1.5} />
                  {business.phoneDisplay}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* All services link grid */}
      <section className="bg-cream py-14 md:py-16 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <ScrollReveal>
            <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-iron/70 text-center mb-8">
              Kaikki palvelut
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/palvelu/${s.slug}`}
                  className={`group flex items-center justify-between px-5 py-4 rounded-xl border transition-all duration-300 ${
                    s.slug === service.slug
                      ? 'bg-charcoal text-white border-charcoal'
                      : 'bg-white/60 border-charcoal/[0.08] hover:bg-white hover:border-charcoal/20'
                  }`}
                >
                  <span className={`font-cormorant text-[18px] ${s.slug === service.slug ? 'text-white' : 'text-charcoal'}`}>
                    {s.title}
                  </span>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.5}
                    className={`transition-transform duration-300 group-hover:translate-x-0.5 ${
                      s.slug === service.slug ? 'text-white/70' : 'text-charcoal/40'
                    }`}
                  />
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        headline={
          <>
            Varaa aika <em className="not-italic">{service.title.toLowerCase()}</em>-hoitoon
          </>
        }
        supportText="Aloita matkasi kohti parempaa oloa Kajaanissa."
        ctaLabel="Varaa aika verkossa"
        backgroundImage={service.heroImg}
        backgroundPosition={service.imgPosition}
      />
    </div>
  );
}

export default ServicePage;
