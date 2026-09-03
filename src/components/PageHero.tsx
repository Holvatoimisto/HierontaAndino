import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  image?: string;
  imagePosition?: string;
  minHeight?: string;
  cta?: { label: string; href: string };
}

/**
 * Shared subpage hero derived from the template's service-page hero:
 * image + dark overlay, eyebrow, Cormorant H1, Inter sub.
 */
export function PageHero({ eyebrow, title, subtitle, image, imagePosition, minHeight = 'min-h-[42vh] md:min-h-[50vh]', cta }: PageHeroProps) {
  return (
    <section className={`relative flex items-center justify-center overflow-hidden ${minHeight}`}>
      {image && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-no-repeat"
            style={{ backgroundImage: `url(${image})`, backgroundPosition: imagePosition ?? 'center', filter: 'contrast(1.04)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.72) 100%)',
            }}
          />
        </>
      )}
      {!image && <div className="absolute inset-0 bg-charcoal" />}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
          opacity: 0.03,
        }}
      />
      <div className="relative z-10 w-full max-w-[720px] mx-auto px-6 md:px-12 pt-[calc(60px+4rem)] md:pt-[calc(68px+5rem)] pb-16 md:pb-20 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-inter text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60 mb-4"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-cormorant text-[32px] md:text-[44px] lg:text-[50px] text-white leading-[1.15] mb-5"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-inter text-[13px] md:text-[15px] text-white/70 leading-[1.7] max-w-[560px]"
          >
            {subtitle}
          </motion.p>
        )}
        {cta && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-8"
          >
            <a
              href={cta.href}
              className="inline-flex items-center justify-center px-10 py-4 rounded-full font-inter text-[13px] font-bold tracking-[0.08em] bg-white text-charcoal shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:-translate-y-1 hover:bg-[#F5F0EE] transition-all duration-300"
            >
              {cta.label}
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
