import { useState } from 'react';
import { Link } from 'react-router-dom';
import { business, services } from '@/data/andino';
import { ScrollReveal } from '@/components/ScrollReveal';

interface QuizOption {
  label: string;
  value: string;
}

interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    question: 'Missä oireesi sijaitsee?',
    options: [
      { label: 'Niska ja hartiat', value: 'niska' },
      { label: 'Selkä', value: 'selka' },
      { label: 'Leuka ja purenta', value: 'leuka' },
      { label: 'Käsi tai olkapää', value: 'kasi' },
      { label: 'Jalka tai lonkka', value: 'jalka' },
      { label: 'Useampi alue', value: 'useampi' },
    ],
  },
  {
    question: 'Mikä kuvaa tilannettasi parhaiten?',
    options: [
      { label: 'Lihaskireys', value: 'kireys' },
      { label: 'Kipu liikkuessa', value: 'kipu' },
      { label: 'Päänsärky tai migreeni', value: 'paansarky' },
      { label: 'Puutuminen tai säteilyoire', value: 'puutuminen' },
      { label: 'Urheiluvamma', value: 'urheiluvamma' },
      { label: 'Palautuminen harjoittelusta', value: 'palautuminen' },
    ],
  },
  {
    question: 'Kuinka kauan oire on jatkunut?',
    options: [
      { label: 'Alle viikon', value: 'viikko' },
      { label: '1–4 viikkoa', value: '4vko' },
      { label: '1–6 kuukautta', value: '6kk' },
      { label: 'Yli 6 kuukautta', value: 'yli6kk' },
      { label: 'Toistuu säännöllisesti', value: 'toistuu' },
    ],
  },
  {
    question: 'Mitä toivot hoidolta eniten?',
    options: [
      { label: 'Kivun lievitystä', value: 'kivunlievitys' },
      { label: 'Parempaa liikkuvuutta', value: 'liikkuvuus' },
      { label: 'Lihaskireyden helpotusta', value: 'kireydenhelpotus' },
      { label: 'Nopeampaa palautumista', value: 'palautuminen' },
      { label: 'Selvyyttä oireen syyhyn', value: 'selvyys' },
    ],
  },
];

interface Recommendation {
  title: string;
  description: string;
  serviceLink: string;
}

// services order in andino.ts: 0 klassinen, 1 urheilu, 2 purentalihas (TMD), 3 päähieronta
function recommend(answers: string[]): Recommendation {
  const [area, situation, , hope] = answers;

  if (area === 'leuka' || (area === 'niska' && situation === 'paansarky')) {
    return {
      title: 'Suosittelemme purentalihashierontaa',
      description: services[2].cardDesc,
      serviceLink: `/palvelu/${services[2].slug}`,
    };
  }
  if (situation === 'paansarky') {
    return {
      title: 'Suosittelemme päähierontaa',
      description: services[3].cardDesc,
      serviceLink: `/palvelu/${services[3].slug}`,
    };
  }
  if (situation === 'urheiluvamma' || hope === 'palautuminen') {
    return {
      title: 'Suosittelemme urheiluhierontaa',
      description: services[1].cardDesc,
      serviceLink: `/palvelu/${services[1].slug}`,
    };
  }
  return {
    title: 'Suosittelemme klassista hierontaa',
    description: services[0].cardDesc,
    serviceLink: `/palvelu/${services[0].slug}`,
  };
}

export function SymptomQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const reset = () => {
    setStep(0);
    setAnswers([]);
  };

  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-10 md:mt-12">
        <div className="max-w-[480px] mx-auto px-6 sm:px-0">
          {step === 0 ? (
            <div className="text-center">
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-iron mb-3">
                Etkö ole varma?
              </p>
              <h3 className="font-cormorant text-[20px] md:text-[23px] text-charcoal leading-[1.35] mb-2.5">
                Selvitä mikä hoito sopii tilanteeseesi
              </h3>
              <p className="font-inter text-[13px] text-iron leading-[1.7] mb-5">
                Vastaa muutamaan kysymykseen ja saat suosituksen oireidesi perusteella.
              </p>
              <button
                onClick={() => {
                  setStep(1);
                  setAnswers([]);
                }}
                className="inline-flex items-center justify-center px-8 py-3 rounded-full font-inter text-[13px] font-medium tracking-[0.04em] bg-charcoal text-white hover:bg-iron transition-all duration-300 cursor-pointer"
              >
                Aloita oirekysely
              </button>
              <p className="font-inter text-[11px] text-iron/50 mt-2.5">Kestää noin 30 sekuntia</p>
            </div>
          ) : step <= 4 ? (
            <div>
              <div className="flex items-center gap-2 mb-8">
                <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-iron">
                  Vaihe {step} / 4
                </span>
                <div className="flex-1 h-[2px] bg-charcoal/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-charcoal rounded-full transition-all duration-500"
                    style={{ width: `${(step / 4) * 100}%` }}
                  />
                </div>
              </div>
              <h3 className="font-cormorant text-[22px] md:text-[24px] text-charcoal leading-[1.35] mb-6">
                {QUESTIONS[step - 1].question}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {QUESTIONS[step - 1].options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      const next = [...answers];
                      next[step - 1] = option.value;
                      setAnswers(next);
                      setStep(step < 4 ? step + 1 : 5);
                    }}
                    className="text-left px-5 py-4 rounded-xl bg-cream/60 border border-charcoal/[0.08] hover:bg-cream hover:border-charcoal/25 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-200 cursor-pointer"
                  >
                    <span className="font-inter text-[14px] text-charcoal">{option.label}</span>
                  </button>
                ))}
              </div>
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="font-inter text-[13px] text-iron hover:text-charcoal transition-colors cursor-pointer"
                >
                  ← Takaisin
                </button>
              )}
            </div>
          ) : (
            (() => {
              const result = recommend(answers);
              return (
                <div className="text-center">
                  <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-iron mb-4">
                    Suosituksemme
                  </p>
                  <h3 className="font-cormorant text-[24px] md:text-[28px] text-charcoal leading-[1.3] mb-4">
                    {result.title}
                  </h3>
                  <p className="font-inter text-[14px] text-iron leading-[1.75] mb-8">
                    {result.description}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={business.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-10 py-4 rounded-full font-inter text-[14px] font-bold tracking-[0.08em] bg-charcoal text-white shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 hover:bg-iron transition-all duration-300"
                    >
                      Varaa aika
                    </a>
                    <Link
                      to={result.serviceLink}
                      className="inline-flex items-center justify-center px-8 py-4 rounded-full font-inter text-[14px] font-medium tracking-wide text-charcoal border border-charcoal/20 hover:border-charcoal/40 hover:bg-charcoal/[0.04] transition-all duration-300"
                    >
                      Tutustu hoitomuotoon
                    </Link>
                  </div>
                  <button
                    onClick={reset}
                    className="font-inter text-[13px] text-iron hover:text-charcoal transition-colors mt-6 cursor-pointer"
                  >
                    Tee kysely uudelleen
                  </button>
                </div>
              );
            })()
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}
