import { useState } from 'react';
import type { ReactNode } from 'react';
import { Plus, Minus } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: ReactNode;
}

/**
 * Template FAQ accordion: hairline-separated rows, Plus/Minus toggle,
 * max-height transition. Light-section variant.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      {items.map((faq, i) => (
        <div key={i} className="border-t border-charcoal/[0.06]">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="group w-full flex items-start justify-between gap-4 py-5 md:py-6 text-left bg-transparent border-none cursor-pointer"
          >
            <span className="font-inter text-[15px] md:text-[16px] font-semibold text-charcoal leading-[1.5]">
              {faq.question}
            </span>
            <span className="shrink-0 mt-[2px] text-iron/50 group-hover:text-iron/70 transition-colors duration-300">
              {openIndex === i ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
            </span>
          </button>
          <div
            className="overflow-hidden transition-all duration-[400ms] ease-out"
            style={{ maxHeight: openIndex === i ? '400px' : '0px', opacity: openIndex === i ? 1 : 0 }}
          >
            <div className="font-inter text-[14px] text-iron leading-[1.75] pb-5 md:pb-6 max-w-[560px]">
              {faq.answer}
            </div>
          </div>
        </div>
      ))}
      <div className="border-t border-charcoal/[0.06]" />
    </div>
  );
}
