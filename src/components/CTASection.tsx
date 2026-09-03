import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { business } from '@/data/andino';

interface CTASectionProps {
  eyebrow?: string;
  headline: React.ReactNode;
  supportText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  showPhone?: boolean;
  backgroundImage?: string;
  backgroundPosition?: string;
  checklist?: string[];
  secondaryLink?: { label: string; href: string };
}

/**
 * Final-CTA band in the template's visual language: dark image overlay,
 * centered Cormorant headline, white pill CTA + phone link.
 */
export function CTASection({
  eyebrow = 'VARAA AIKA',
  headline,
  supportText,
  ctaLabel = 'Varaa aika',
  ctaHref = business.bookingUrl,
  ctaExternal = true,
  showPhone = true,
  backgroundImage = '/images/hero-andino.jpg',
  backgroundPosition,
  checklist,
  secondaryLink,
}: CTASectionProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat scale-110"
        style={{ backgroundImage: `url(${backgroundImage})`, backgroundPosition: backgroundPosition ?? 'center' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(20,16,12,0.50) 0%, rgba(20,16,12,0.82) 55%, rgba(20,16,12,0.97) 100%), linear-gradient(180deg, rgba(20,16,12,0.85) 0%, rgba(20,16,12,0.22) 35%, rgba(20,16,12,0.42) 65%, rgba(20,16,12,0.94) 100%)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
      />
      <div className="relative z-10 w-full max-w-[520px] mx-auto px-6 py-20">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">{eyebrow}</p>
            <h2 className="font-cormorant text-[28px] md:text-[34px] text-white leading-[1.25] mb-4">{headline}</h2>
            {supportText && (
              <p className="font-inter text-[15px] text-white/75 leading-[1.6] mb-10 max-w-[380px] mx-auto">{supportText}</p>
            )}

            {checklist && checklist.length > 0 && (
              <ul className="flex flex-col items-center gap-2 mb-8">
                {checklist.map((item) => (
                  <li key={item} className="font-inter text-[13px] text-white/75 tracking-wide flex items-center gap-2">
                    <span className="text-accent">✓</span> {item}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-col items-center gap-3">
              <a
                href={ctaHref}
                {...(ctaExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center justify-center px-14 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-accent text-white shadow-[0_4px_16px_rgba(193,18,31,0.25)] hover:-translate-y-0.5 hover:bg-[#A00E18] transition-all duration-300 w-full max-w-[280px]"
              >
                {ctaLabel}
              </a>
              {showPhone && (
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center justify-center gap-2 font-inter text-[15px] font-medium text-white/80 tracking-wide no-underline hover:text-white transition-colors duration-300 py-2"
                >
                  <Phone size={15} strokeWidth={1.5} />
                  {business.phoneDisplay}
                </a>
              )}
              {secondaryLink && (
                <Link
                  to={secondaryLink.href}
                  className="inline-flex items-center justify-center gap-1.5 font-inter text-[13px] font-medium text-white/60 hover:text-white transition-colors duration-300 py-1"
                >
                  {secondaryLink.label}
                </Link>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
