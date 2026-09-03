type SymptomIconName = 'niska' | 'selka' | 'lihas' | 'paansarky' | 'rsi' | 'stressi';

const ICONS: Record<SymptomIconName, React.ReactNode> = {
  niska: (
    <>
      <path d="M12.2 5.3c-1.1 1.8-1.4 4-.8 6.1.5 1.5 1.5 2.7 2.5 3.6v3.2c0 1.4-.7 2.5-1.9 3.1l-6.5 3.2" />
      <path d="M19.8 5.3c1.1 1.8 1.4 4 .8 6.1-.5 1.5-1.5 2.7-2.5 3.6v3.2c0 1.4.7 2.5 1.9 3.1l6.5 3.2" />
      <path d="M12.2 5.3c2.3-1.2 5.3-1.2 7.6 0" />
      <path d="M12.6 15.3c-1.1 1.2-1.4 2.8-.8 4.3" />
    </>
  ),
  selka: (
    <>
      <path d="M8.2 8.5c2.1-2 4.8-3 7.8-3s5.7 1 7.8 3" />
      <path d="M8.2 8.5c1.8 3.6 2.1 7.1.8 11.1-.8 2.4-.4 4.9 1 6.9" />
      <path d="M23.8 8.5c-1.8 3.6-2.1 7.1-.8 11.1.8 2.4.4 4.9-1 6.9" />
      <path d="M16.2 7.8c-1.1 3.1 1.1 5.2 0 8.1-1 2.7.7 5.3-.1 8.2" />
      <path d="m13.8 11.5 2.2.7 2.2-.7M13.8 16.2l2.2.7 2.2-.7M13.9 21l2.2.7 2.1-.7" />
    </>
  ),
  lihas: (
    <>
      <path d="M5.5 9.7c5.1.1 6.6 3.7 10.5 6.3 3.9 2.6 5.4 6.2 10.5 6.3" />
      <path d="M5.5 22.3c5.1-.1 6.6-3.7 10.5-6.3 3.9-2.6 5.4-6.2 10.5-6.3" />
      <path d="M7.3 16h17.4" />
      <path d="M14.1 13.9c.7 1.3.7 2.9 0 4.2M17.9 13.9c-.7 1.3-.7 2.9 0 4.2" />
    </>
  ),
  paansarky: (
    <>
      <path d="M19.8 26.5v-3.2c3.5-1.6 5.8-5 5.8-9 0-5.4-4.2-9.5-9.6-9.5S6.4 9 6.4 14.4c0 5.5 4 9.5 9.4 9.5" />
      <path d="M15.8 23.9v2.6" />
      <path d="M9.6 14.6c1.2-1 2.8-1 4 0" />
      <path d="m7.8 10.8-2.2-1.3M7 14.2H4.5M8.1 17.6l-2.2 1.3" />
    </>
  ),
  rsi: (
    <>
      <path d="M4.5 21h7.4c1.2 0 2.3.5 3.1 1.3l1.4 1.5c1.8 1.9 4.8 2 6.7.2l3.1-3c.9-.8.9-2.2.1-3.1-.8-.9-2.1-1-3-.2l-2.4 2" />
      <path d="M4.5 13.8h8.8l3.2-5c.7-1.1 2-1.4 3.1-.8 1 .6 1.4 1.9.8 3l-2.1 4.1h4.1c2.8 0 5.1 2.3 5.1 5.1" />
      <path d="M11.8 14.1c-.7 2.2-.7 4.4.1 6.6" />
      <path d="M14.5 14.4c-.5 1.9-.4 3.8.2 5.6" />
    </>
  ),
  stressi: (
    <>
      <path d="M16 26.7C10.1 26.7 5.4 22 5.4 16S10.1 5.3 16 5.3c4.7 0 8.7 3.1 10.1 7.4" />
      <path d="M9.3 16c2.2-1.8 3.8 1.8 6 0s3.8-1.8 6 0 3.8 1.8 6 0" />
      <path d="M16 26.7h4.3" />
    </>
  ),
};

export function SymptomIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {ICONS[name as SymptomIconName] ?? null}
    </svg>
  );
}
