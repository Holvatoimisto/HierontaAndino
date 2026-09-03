import type { ReactNode } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  dark?: boolean;
  className?: string;
}

/** Centered eyebrow + Cormorant heading + optional lead, template style. */
export function SectionHeading({ eyebrow, title, body, dark = false, className = '' }: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <div className={`text-center mb-12 md:mb-16 ${className}`}>
        {eyebrow && (
          <p
            className={`font-inter text-[11px] font-semibold uppercase tracking-[0.2em] mb-5 ${
              dark ? 'text-white/60' : 'text-iron/70'
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-cormorant text-[26px] md:text-[32px] leading-[1.35] ${body ? 'mb-6' : ''} ${
            dark ? 'text-white' : 'text-charcoal'
          }`}
        >
          {title}
        </h2>
        {body && (
          <p
            className={`font-inter text-[14px] leading-[1.75] max-w-[480px] mx-auto ${
              dark ? 'text-white/65' : 'text-iron'
            }`}
          >
            {body}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}
