import { holidayNotice } from '@/data/andino';

interface HolidayNoticeProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function HolidayNotice({ variant = 'light', className = '' }: HolidayNoticeProps) {
  const { year, month, day } = holidayNotice.hideFrom;
  if (new Date() >= new Date(year, month, day)) return null;

  return (
    <aside
      aria-label="Joululoman aukioloajat"
      className={`rounded-lg border-l-2 px-4 py-3 font-inter text-[13px] leading-[1.7] ${
        variant === 'dark'
          ? 'border-[#E95D49] bg-white/[0.04] text-white/70'
          : 'border-accent bg-accent/[0.06] text-charcoal'
      } ${className}`}
    >
      {holidayNotice.text}
    </aside>
  );
}
