/**
 * Hieronta & Kehonhuolto Andino — content source of truth.
 *
 * ALL customer-facing strings in this file are copied VERBATIM from the
 * read-only Andino reference repository (src/pages/*.tsx, src/components/Layout.tsx).
 * Do not edit wording here — visual presentation lives in the page components.
 */

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  subtitle: string;
  heroImg: string;
  /** object/background position so the treatment (not the practitioner) stays centered */
  imgPosition: string;
  cardDesc: string;
  overview: string;
  whatIs: string;
  howItWorks: string[];
  benefits: string[];
  conditions: string[];
  sessionInfo: { duration: string; price: string; includes: string };
  faq: FaqEntry[];
}

export const business = {
  name: 'Hieronta & Kehonhuolto Andino',
  legalName: 'Hieronta ja Kehonhuolto Andino',
  tagline: 'Andy Nwannah • H.K.A',
  practitioner: 'Andy Nwannah',
  logo: '/images/logo-andino.png',
  phoneDisplay: '050 550 9799',
  // Approved fix: displayed number is 050 550 9799, so all tel: links use it
  // (the reference repo's Layout.tsx had a stale tel: destination).
  phoneHref: 'tel:0505509799',
  email: 'kehonhuolto.andino@gmail.com',
  address: 'Onnelantie 1, 87100 Kajaani',
  mapsUrl: 'https://maps.google.com/?q=Onnelantie+1,+87100+Kajaani',
  googleReviewsUrl: 'https://www.google.com/maps/search/Hieronta+ja+Kehonhuolto+Andino+Kajaani',
  bookingUrl: 'https://vello.fi/hierontajakehonhuoltoandino/',
  shopifyUrl: 'https://kehonhuoltoandino.myshopify.com',
  openingHours: [
    { days: 'Maanantai–perjantai', hours: '10:00 – 18:00' },
    { days: 'Kesäaikaan lauantaisin', hours: '11:00 – 14:00' },
  ],
  paymentMethods: ['Käteinen', 'Visa', 'Mastercard', 'Smartum', 'ePassi'],
  googleRating: '4.9/5',
  reviewCount: '200+',
};

export const holidayNotice = {
  text: 'Joulun aukiolo: suljettu 24.–26.12.2026, avoinna normaalisti ma–ke 28.–30.12. klo 10–18, suljettu 31.12.2026–4.1.2027. Avaamme jälleen 5.1.2027.',
  hideFrom: { year: 2027, month: 0, day: 5 },
};

export const navItems: NavItem[] = [
  { label: 'Etusivu', href: '/' },
  { label: 'Palvelut', href: '#' },
  { label: 'Hinnasto', href: '/hinnasto' },
  { label: 'UKK', href: '/usein-kysyttya' },
  { label: 'Meistä', href: '/meista' },
  { label: 'Yrityksille', href: '/yrityksille' },
  { label: 'Verkkokauppa', href: business.shopifyUrl, external: true },
  { label: 'Yhteystiedot', href: '/yhteystiedot' },
];

export const serviceNavItems: NavItem[] = [
  { label: 'Klassinen hieronta', href: '/palvelu/klassinen-hieronta' },
  { label: 'Urheiluhieronta', href: '/palvelu/urheiluhieronta' },
  { label: 'Purentalihashieronta', href: '/palvelu/purentilihashieronta' },
  { label: 'Päähieronta', href: '/palvelu/paahieronta' },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Palvelut',
    links: [
      { label: 'Klassinen hieronta', href: '/palvelu/klassinen-hieronta' },
      { label: 'Urheiluhieronta', href: '/palvelu/urheiluhieronta' },
      { label: 'Purentalihashieronta', href: '/palvelu/purentilihashieronta' },
      { label: 'Päähieronta', href: '/palvelu/paahieronta' },
    ],
  },
  {
    title: 'Pikalinkit',
    links: [
      { label: 'Etusivu', href: '/' },
      { label: 'Hinnasto', href: '/hinnasto' },
      { label: 'UKK', href: '/usein-kysyttya' },
      { label: 'Meistä', href: '/meista' },
      { label: 'Yhteystiedot', href: '/yhteystiedot' },
      { label: 'Nettiajanvaraus →', href: 'https://vello.fi/hierontajakehonhuoltoandino/', external: true },
    ],
  },
];

/* ────────────────────────── ETUSIVU ────────────────────────── */

export const home = {
  hero: {
    image: '/images/hero-andino.jpg',
    imageAlt: 'Hieronta ja Kehonhuolto Andino — Kajaani',
    label: 'HIERONTA & KEHONHUOLTO ANDINO · KAJAANI',
    titlePrefix: 'Koulutettua hierontaa ',
    titleEm: 'Kajaanin',
    titleSuffix: ' alueella',
    sub: 'Klassista ja urheiluhierontaa yli 5 vuoden kokemuksella. Autan selkä-, niska- ja lihaskipuihin — yksilöllisesti ja ammattitaidolla.',
    ctaPrimary: 'Varaa aika',
    ctaSecondary: '050 550 9799',
    trust: '4.9/5 Google-arvosteluissa · 200+ arvostelua',
    card: {
      value: '5+',
      label: 'Vuotta kokemusta',
      services: 'Klassinen · Urheilu · TMD · Pää',
      location: 'Kajaani',
    },
  },
  firstVisit: {
    label: 'Ensimmäinen käynti sisältää',
    items: [
      { icon: 'CheckCircle', text: 'Alkututustumisen' },
      { icon: 'Stethoscope', text: 'Vaivojen kartoituksen' },
      { icon: 'HeartPulse', text: 'Yksilöllisen hoidon' },
    ],
  },
  symptoms: {
    label: 'TERVETULOA',
    titlePrefix: 'Hoidan ',
    titleEm: 'vaivasi',
    titleSuffix: ' ammattitaidolla',
    paragraph:
      'Vastaanotollani Kajaanin keskustassa hoito suunnitellaan aina sen mukaan, mitä kehosi juuri nyt tarvitsee. Olipa kyse kivusta, kireydestä, kuormituksesta tai palautumisen tarpeesta, tavoitteena on auttaa sinua voimaan paremmin yksilöllisellä hoidolla.',
    image: '/images/hierontaandino-rotated.jpg',
    imageAlt: 'Hieronta Kajaani',
    cards: [
      { icon: 'niska', text: 'Niska- ja hartiakivut', desc: 'Toistuvat ja pitkittyneet kivut' },
      { icon: 'selka', text: 'Selkävaivat', desc: 'Ala- ja yläselän jäykkyys' },
      { icon: 'lihas', text: 'Lihaskireydet', desc: 'Urheilu ja työperäiset' },
      { icon: 'paansarky', text: 'Päänsärky', desc: 'Stressiperäiset ja jännitykset' },
      { icon: 'rsi', text: 'RSI-oireet', desc: 'Toistuva rasitus' },
      { icon: 'stressi', text: 'Stressi', desc: 'Rentoutuminen ja palautuminen' },
    ],
  },
  servicesSection: {
    label: 'PALVELUT',
    titleEm: 'Kehon',
    titleSuffix: ' eri tarpeisiin',
    sub: 'Koulutetun hierojan palvelut Kajaanissa — yli 5 vuoden kokemuksella.',
    linkText: 'Lue lisää',
  },
  pricingPreview: {
    label: 'HINNASTO',
    titlePrefix: 'Läpinäkyvää ',
    titleEm: 'hinnoittelua',
    note: 'Hoidon kesto valitaan aina tarpeesi mukaisesti. Smartumilla ja ePassilla maksettaessa lisätään 2 € palvelumaksu.',
    main: {
      title: 'Klassinen hieronta',
      duration: '30–90 min',
      price: '35–85 €',
      breakdown: '30 min 35 € · 45 min 50 € · 60 min 65 € · 75 min 70 € · 90 min 85 €',
      payments: 'Maksutavat: Visa, Mastercard, Smartum, ePassi',
      cta: 'Varaa aika',
    },
    secondary: {
      title: 'Päähieronta',
      duration: '30 minuuttia',
      price: '35 €',
      desc: 'Rentouttava päänahan, niska- ja hartiaseudun hieronta. Syvärentouttava kokemus.',
    },
    linkText: 'Katso täysi hinnasto',
  },
  testimonials: {
    label: 'ASIAKASKOKEMUKSET',
    titlePrefix: 'Mitä asiakkaat ',
    titleEm: 'sanovat',
    ratingGoogle: '4.9/5 Google-arvosteluissa · 200+ arvostelua',
    ratingVello: '119 Vello-arvostelua',
    items: [
      {
        text: 'Maailman parasta hierontaa. Andy on todellinen ammattilainen ja huomaa heti missä ongelmakohdat ovat. Suosittelen lämpimästi!',
        author: 'Laura M.',
        location: 'Kajaani',
      },
      {
        text: 'En olisi uskonut miten suuri vaikutus hieronnalla voi olla. Kipu on helpottanut selvästi ja olen saanut nukuttua paremmin.',
        author: 'Janne K.',
        location: 'Kajaani',
      },
      {
        text: 'Andy osaa hommansa. Ammattitaitoinen, ystävällinen ja asiakasta kuunteleva hieroja. Tulen varmasti uudelleen!',
        author: 'Sari L.',
        location: 'Kajaani',
      },
    ],
  },
  whyUs: {
    label: 'MIKSI ANDINO?',
    titlePrefix: 'Täällä ',
    titleEm: 'sinua',
    titleSuffix: ' varten',
    paragraphs: [
      'Olen Andy Nwannah, koulutettu hieroja ja Suomen Hierojat ja Mankaalit ry:n jäsen. Hieronta ja Kehonhuolto Andino toimii Kajaanin keskustassa, Onnelantiellä.',
      'Jokainen hoito räätälöidään yksilöllisesti — olit sitten urheilija, toimistotyöläinen tai etsit apua pitkittyneisiin vaivoihin. Tavoitteenani on auttaa sinua voimaan paremmin.',
    ],
    checklist: [
      'Koulutettu hieroja (SHM ry:n jäsen)',
      'Klassinen, urheilu- ja purentalihashieronta',
      '5+ vuoden kokemus alalta',
      'Yksilöllinen hoito jokaiselle',
      'Kajaani, Onnelantie 1',
    ],
    cta: 'Lue lisää Andinosta',
    image: '/images/andino-miksi.png',
    imageAlt: 'Andy Nwannah — Hieroja Kajaani',
  },
  cta: {
    titlePrefix: 'Parempi olo voi alkaa ',
    titleEm: 'yhdestä käynnistä',
    text: 'Älä jää kipujen kanssa yksin. Varaa aika tänään ja koe eron, jonka ammattitaitoinen hieronta voi tehdä.',
    ctaPrimary: 'Varaa aika verkossa',
    ctaPhone: 'Soita 050 550 9799',
    email: business.email,
    addressCard: {
      name: 'Hieronta ja Kehonhuolto Andino',
      address: 'Onnelantie 1, 87100 Kajaani',
      phone: '050 550 9799',
    },
  },
};

/* ────────────────────────── PALVELUT ────────────────────────── */

export const services: ServiceDetail[] = [
  {
    slug: 'klassinen-hieronta',
    title: 'Klassinen hieronta',
    subtitle: 'Rauhoittava ja rentouttava hieronta Kajaanissa',
    heroImg: '/images/palvelu-klassinen.png',
    imgPosition: '50% 72%',
    cardDesc:
      'Rauhoittava ja lihaksia rentouttava hieronta, joka lievittää jännitystä, parantaa verenkiertoa ja auttaa palautumaan arjen rasituksista.',
    overview:
      'Klassinen hieronta on perinteinen, koko kehon rentouttava hoitomuoto, joka lievittää lihasjännitystä, parantaa verenkiertoa ja auttaa palautumaan arjen rasituksista.\n\nHieronta sopii kaikille, jotka kaipaavat rentoutumista, kivunlievitystä tai apua lihaskireyksiin. Hoito räätälöidään aina yksilöllisesti tilanteen ja tarpeiden mukaan.',
    whatIs:
      'Klassinen hieronta sisältää erilaisia hierontatekniikoita, kuten sivelyä, hankautta, puristusta ja taputusta. Nämä tekniikat stimuloivat verenkiertoa, aineenvaihduntaa ja lymfakiertoa.\n\nHoidon aikana käytetään hierontaöljyä, joka auttaa käsien liukumista ja tekee hoidosta miellyttävän.',
    howItWorks: [
      'Alkukeskustelu — kuulemme vaivastasi ja toiveistasi',
      'Hoito — klassinen hieronta koko keholle tai ongelma-alueille',
      'Loppurentoutus — hetki rauhoittumiseen hoidon jälkeen',
      'Jatkohoito-ohjeet — vinkkejä kotona tehtävään huoltoon',
    ],
    benefits: [
      'Vähentää lihasjännitystä ja -kipua',
      'Parantaa verenkiertoa ja aineenvaihduntaa',
      'Auttaa stressin hallinnassa',
      'Parantaa unen laatua',
      'Edistää palautumista rasituksesta',
    ],
    conditions: [
      'Lihaskireydet',
      'Niska- ja hartiavaivat',
      'Selkäkivut',
      'Päänsärky',
      'Stressi',
      'Unettomuus',
      'Palautuminen rasituksesta',
      'Yleinen rentoutuminen',
    ],
    sessionInfo: { duration: '30–90 min', price: '35–85 €', includes: 'Alkukeskustelu, hieronta ja jatkohoito-ohjeet' },
    faq: [
      {
        q: 'Kuinka pitkän hoidon minun pitäisi varata?',
        a: '30 min riittää kohdennettuun alueeseen, 45–60 min on hyvä peruskestokoko keholle, 75–90 min antaa syvemmän rentoutumisen.',
      },
      { q: 'Pitääkö minun ottaa jotain mukaan?', a: 'Ei tarvitse. Tulet vain paikalle ja minä hoidan loput.' },
      {
        q: 'Kuinka usein kannattaa käydä hieronnassa?',
        a: 'Akuuteissa kivuissa 1–2 kertaa viikossa. Ylläpitohoidossa 2–4 viikon välein.',
      },
    ],
  },
  {
    slug: 'urheiluhieronta',
    title: 'Urheiluhieronta',
    subtitle: 'Tehokasta palautumista aktiivisille liikkujille',
    heroImg: '/images/palvelu-urheilu.png',
    imgPosition: '50% 80%',
    cardDesc:
      'Kohdennettu hieronta urheilijoille ja aktiivisille liikkujille. Auttaa palautumisessa, ehkäisee vammoja ja parantaa suorituskykyä.',
    overview:
      'Urheiluhieronta on kohdennettua, syvempää hierontaa, joka on suunniteltu erityisesti urheilijoille ja aktiivisesti liikkuville henkilöille. Se auttaa palautumisessa, ehkäisee vammoja ja parantaa suorituskykyä.\n\nHieronta soveltuu niin kovaan treenaaville kuin satunnaisemmillekin liikkujille.',
    whatIs:
      'Urheiluhieronta yhdistelee erilaisia tekniikoita, kuten syvää kudoshierontaa, venyttelyä ja mobilisointia. Tavoitteena on nopeuttaa palautumista, parantaa liikkuvuutta ja vähentää loukkaantumisriskiä.',
    howItWorks: [
      'Alkukeskustelu — urheilutausta ja tavoitteet',
      'Kohdennettu hieronta — syvä kudostyöskentely',
      'Venyttely ja mobilisointi — parannetaan liikkuvuutta',
      'Jatkohjeet — palautumiseen ja ennaltaehkäisyyn',
    ],
    benefits: [
      'Nopeuttaa palautumista harjoittelusta',
      'Ehkäisee lihasvammoja',
      'Parantaa liikkuvuutta ja suorituskykyä',
      'Vähentää lihasjännitystä',
      'Auttaa urheiluvammojen hoidossa',
    ],
    conditions: [
      'Lihaskireydet',
      'Palautuminen treenistä',
      'Urheiluvammat',
      'Niveljäykkyys',
      'Lihasvammat',
      'Rasitusvammat',
      'Palautuminen kilpailuista',
      'Yleinen lihashuolto',
    ],
    sessionInfo: { duration: '45–90 min', price: '50–85 €', includes: 'Keskustelu, urheiluhieronta ja jatkohjeet' },
    faq: [
      {
        q: 'Sopiiko urheiluhieronta minulle, jos en harrasta urheilua?',
        a: 'Kyllä sopii. Hoito on vain intensiivisempää ja kohdennetumpaa kuin klassinen hieronta.',
      },
      {
        q: 'Milloin ennen kilpailua kannattaa tulla hierontaan?',
        a: 'Kevennys 1–2 päivää ennen. Syvempi hieronta viimeistään 3–5 päivää ennen kilpailua.',
      },
      {
        q: 'Kuinka pian harjoittelun jälkeen voin tulla hierontaan?',
        a: 'Mieluiten saman päivän aikana tai seuraavana päivänä. Näin saat parhaan hyödyn palautumiselle.',
      },
    ],
  },
  {
    slug: 'purentilihashieronta',
    title: 'Purentalihashieronta (TMD)',
    subtitle: 'Erikoishoito leukanivelvaivoihin',
    heroImg: '/images/palvelu-purentilihas.png',
    imgPosition: '50% 62%',
    cardDesc:
      'Erikoishoito leukanivelvaivoihin. Lievittää päänsärkyä, niska- ja kasvojen jännitystä puremisesta johtuvien ongelmien taustalla.',
    overview:
      'Purentalihashieronta eli TMD-hoito on erikoistunut hierontamuoto, joka keskittyy leukanivelalueen lihaksiin ja kudoksiin. Se auttaa lukko- ja naksahdusoireisiin, päänsärkyyn sekä niska- ja kasvojen jännitykseen.\n\nOlen käynyt erityiskoulutuksen purentalihashieronnan tekniikoissa ja voin auttaa moniin leukanivelalueen ongelmiin.',
    whatIs:
      'Purentalihashieronnassa työstetään suun sisä- ja ulkopuolella olevia lihaksia. Hoito voi sisältää myös pään, niskan ja hartioiden alueen käsittelyn, sillä nämä alueet ovat usein yhteydessä toisiinsa.',
    howItWorks: [
      'Alkututkimus — kartoitetaan oireet ja taustat',
      'Sisäinen ja ulkoinen lihastyöskentely',
      'Ohjeet kotiharjoituksiin ja rentoutumiseen',
      'Seuranta — arvioidaan hoitotuloksia',
    ],
    benefits: [
      'Vähentää leukanivelkipua',
      'Auttaa lukko- ja naksahdusoireisiin',
      'Lieventää päänsärkyä',
      'Vähentää niska- ja hartiaseudun jännitystä',
      'Parantaa suun avaamista',
    ],
    conditions: [
      'Leukanivelkipu',
      'Lukko-oireet',
      'Naksahdus leuassa',
      'Puremisvaikeudet',
      'Päänsärky',
      'Kasvojen jännitys',
      'Niska-hartiavaivat',
      'Bruxismi (hampaiden narskutus)',
    ],
    sessionInfo: { duration: '45–60 min', price: '50–65 €', includes: 'Tutkimus, hoito ja kotiohjeet' },
    faq: [
      {
        q: 'Kuinka monta hoitokertaa tarvitsen?',
        a: 'Yleensä 3–6 kertaa riippuen oireiden vaikeusasteesta. Ensimmäisellä kerralla arvioimme tilanteen.',
      },
      {
        q: 'Onko hoito kivulias?',
        a: 'Hoito on yleensä miellyttävää, mutta tietyt kohdat voivat tuntua herkiltä. Kerro aina, jos tunnet epämukavuutta.',
      },
      {
        q: 'Voiko purentalihashieronta korvata hammaslääkärin?',
        a: 'Ei korvaa. Suosittelen yhteistyötä hammaslääkärin tai purennan erikoishammaslääkärin kanssa.',
      },
    ],
  },
  {
    slug: 'paahieronta',
    title: 'Päähieronta',
    subtitle: 'Syvärentouttava hoito stressiin ja päänsärkyyn',
    heroImg: '/images/palvelu-paahieronta.png',
    imgPosition: '50% 66%',
    cardDesc:
      'Syvärentouttava päänahan, niska- ja hartiaseudun hieronta, joka lievittää stressiä, päänsärkyä ja parantaa uneen laatua.',
    overview:
      'Päähieronta on syvärentouttava hoito, joka keskittyy päänahan, niska- ja hartiaseudun alueelle. Se auttaa stressiin, päänsärkyyn ja jännitykseen, ja tarjoaa täydellisen hemmotteluhetken arjen keskellä.\n\nPäähieronta on erinomainen lisä klassisen hieronnan rinnalla tai itsenäisenä hoitona.',
    whatIs:
      'Päähieronnassa käytetään erilaisia tekniikoita, jotka stimuloivat päänahan hermopäätteitä, rentouttavat lihaksia ja parantavat verenkiertoa. Hoito voi sisältää myös kasvojen ja korvien alueen käsittelyn.',
    howItWorks: [
      'Rentoutuminen — hetki rauhoittumiseen',
      'Päänahan ja niskan hieronta',
      'Kasvojen ja korvien alueen käsittely',
      'Loppuhetki — nauti rentoutumisesta',
    ],
    benefits: [
      'Vähentää stressiä ja jännitystä',
      'Auttaa päänsärkyyn ja migreeniin',
      'Parantaa unen laatua',
      'Stimuloi verenkiertoa päänahassa',
      'Syvärentouttava kokemus',
    ],
    conditions: [
      'Stressi',
      'Päänsärky',
      'Migreeni',
      'Unettomuus',
      'Päänahan jännitys',
      'Niskajännitys',
      'Yleinen väsymys',
      'Rentoutumisen tarve',
    ],
    sessionInfo: { duration: '30 min', price: '35 €', includes: 'Päähieronta kokonaisvaltaisena hoitona' },
    faq: [
      {
        q: 'Voiko päähierontaa yhdistää klassiseen hierontaan?',
        a: 'Ehdottomasti! Voit varata esimerkiksi 60 min klassisen hieronnan, johon sisältyy päähieronta.',
      },
      {
        q: 'Onko päähieronta turvallista?',
        a: 'Kyllä. Hoito on turvallinen ja miellyttävä. Kerro, jos sinulla on erityisiä terveysongelmia.',
      },
      {
        q: 'Kuinka usein kannattaa käydä päähieronnassa?',
        a: 'Viikoittainen tai kahden viikon välein on hyvä rytmi. Myös kertahoito tuo helpotusta.',
      },
    ],
  },
];

/* ────────────────────────── HINNASTO ────────────────────────── */

export const hinnasto = {
  hero: {
    label: 'HINNASTO',
    titlePrefix: 'Hinnasto ',
    titleEm: 'Kajaanissa',
    sub: 'Selkeät hinnat — ei piilomaksuja.',
  },
  mainCard: {
    title: 'Klassinen hieronta',
    duration: '30–90 min',
    price: '35–85 €',
    rows: [
      { time: '30 min', price: '35 €' },
      { time: '45 min', price: '50 €' },
      { time: '60 min', price: '65 €' },
      { time: '75 min', price: '70 €' },
      { time: '90 min', price: '85 €' },
    ],
    note: 'Smartumilla ja ePassilla maksettaessa lisätään 2 € palvelumaksu.',
    cta: 'Varaa aika',
  },
  secondaryCard: {
    title: 'Päähieronta',
    duration: '30 min',
    price: '35 €',
    desc: 'Syvärentouttava päänahan, niska- ja hartiaseudun hieronta.',
    cta: 'Varaa aika',
  },
  benefitCards: [
    { icon: 'Shield', title: 'Ei piilokustannuksia', desc: 'Hinta on aina sama kuin mitä näet täällä.' },
    { icon: 'Zap', title: '5+ vuoden kokemus', desc: 'Koulutettu hieroja vuodesta 2019.' },
    { icon: 'HeartPulse', title: 'Yksilöllinen hoito', desc: 'Jokainen hoito räätälöidään sinulle.' },
    { icon: 'Shield', title: 'Ajanvaraus helposti', desc: 'Varaa verkossa tai soittamalla.' },
  ],
  paymentsSection: {
    title: 'Maksutavat',
    methods: [
      { name: 'Visa & Mastercard', desc: 'Maksa vastaanotolla kortilla' },
      { name: 'Smartum', desc: 'Liikunta- ja hyvinvointietu (+2 €)' },
      { name: 'ePassi', desc: 'Liikunta- ja hyvinvointietu (+2 €)' },
    ],
  },
  faqTitle: 'Usein kysyttyä hinnoittelusta',
  faq: [
    { q: 'Sisältääkö hinta alv:n?', a: 'Kyllä, kaikki hinnat sisältävät arvonlisäveron (alv 25,5 %).' },
    {
      q: 'Miten Smartum/ePassi -maksu toimii?',
      a: 'Maksat vastaanotolla sovelluksella tai kortilla. Huomioithan 2 € palvelumaksun.',
    },
    { q: 'Voinko perua ajan?', a: 'Kyllä, ilmainen peruutus viimeistään 24 tuntia ennen varattua aikaa.' },
    { q: 'Onko lahjakortteja saatavilla?', a: 'Kyllä. Lahjakortteja voi ostaa Vellon kautta.' },
  ],
  cta: {
    title: 'Varaa aikasi tänään',
    text: 'Yksi hoitokerta voi olla alku matkallesi kohti parempaa oloa.',
    ctaPrimary: 'Varaa aika',
    ctaPhone: '050 550 9799',
  },
};

/* ─────────────────────── USEIN KYSYTTYÄ ─────────────────────── */

export const ukk = {
  hero: {
    label: 'USEIN KYSYTTYÄ',
    titlePrefix: 'Vastauksia ',
    titleEm: 'yleisimpiin',
    titleSuffix: ' kysymyksiin',
    sub: 'Löydä vastaus kysymykseesi tai ota suoraan yhteyttä — autan mielelläni.',
  },
  categories: [
    {
      icon: 'Stethoscope',
      title: 'Hoidot',
      questions: [
        {
          q: 'Mikä hierontamuoto minulle sopii?',
          a: 'Valitsemme hierontamuodon aina asiakkaan vaivan ja toiveiden mukaisesti ensimmäisellä käyntikerralla. Voit myös valita suoraan haluamasi hoidon ajanvarauksen yhteydessä.',
        },
        {
          q: 'Kuinka monta hoitokertaa tarvitsen?',
          a: 'Akuutit vaivat voivat helpottaa jo 1–3 hoitokerralla. Kroonisiin ja pitkäkestoisiin oireisiin suositellaan yleensä 3–6 hoitokertaa säännöllisellä väliajalla.',
        },
        {
          q: 'Sattuuko hieronta?',
          a: 'Hierontani on suunniteltu olevan tehokasta mutta miellyttävää. Kerro aina, jos tunnet epämukavuutta — voin säätää tekniikkaa ja painetta.',
        },
        {
          q: 'Mikä on ero klassisen hieronnan ja urheiluhieronnan välillä?',
          a: 'Klassinen hieronta on rauhallisempaa ja kokonaisvaltaisempaa kehon rentouttamista. Urheiluhieronta on syvempää ja kohdistetumpaa, suunniteltu aktiiviliikkujille ja urheilijoille.',
        },
        {
          q: 'Voinko yhdistää eri hierontamuotoja?',
          a: 'Ehdottomasti. Voimme yhdistää esimerkiksi klassisen hieronnan ja purentalihashieronnan saman käynnin aikana.',
        },
      ],
    },
    {
      icon: 'Calendar',
      title: 'Ajanvaraus ja käynti',
      questions: [
        {
          q: 'Miten voin varata ajan?',
          a: 'Voit varata ajan helposti Vello-nettipalvelun kautta osoitteessa vello.fi/hierontajakehonhuoltoandino/ tai soittamalla numeroon 050 550 9799.',
        },
        {
          q: 'Kuinka pitkiä ajat ovat?',
          a: 'Tarjoan hierontaa 30, 45, 60, 75 ja 90 minuutin ajanjaksoilla. Intialainen päähieronta kestää 30 minuuttia. Valitse sinulle sopiva kesto ajanvarauksessa.',
        },
        {
          q: 'Pitääkö minulla olla lääkärin lähete?',
          a: 'Ei tarvitse. Voit varata ajan suoraan ilman lähetettä. Kela-korvaus ei kuitenkaan ole mahdollinen, sillä olen koulutettu hieroja.',
        },
        {
          q: 'Mitä minun pitää ottaa mukaan?',
          a: 'Pukeudu mukaviin, liikkumista helpottaviin vaatteisiin. Hieronta voidaan tehdä joko suoraan iholle tai vaatteiden päältä toiveidesi mukaan.',
        },
        {
          q: 'Voinko tulla ilman diagnoosia?',
          a: 'Kyllä. Monet asiakkaistani tulevat ilman diagnoosia, ja minä autan selvittämään tilanteen ja suunnittelemaan hoidon.',
        },
        {
          q: 'Kuinka pitkän välin pitää olla edellisestä hoidosta?',
          a: 'Akuuteissa vaivoissa 3–7 päivän väli. Kroonisiin oireisiin riittää 1–2 viikon väli. Kuuntelen aina kehoasi ja annan suosituksen.',
        },
      ],
    },
    {
      icon: 'CreditCard',
      title: 'Maksut ja korvaukset',
      questions: [
        {
          q: 'Mikä on hieronnan hinta?',
          a: 'Hieronnan hinta riippuu kestosta: 30 min 35 €, 45 min 50 €, 60 min 65 €, 75 min 70 €, 90 min 85 €. Intialainen päähieronta 30 min 35 €.',
        },
        {
          q: 'Sisältyykö hintaan kaikki hierontamuodot?',
          a: 'Kyllä. Hinta määräytyy hoidon keston mukaan, ei hierontatekniikan mukaan. Valitse haluamasi tekniikka tai anna minun ehdottaa sopivaa.',
        },
        {
          q: 'Maksutavatko teillä käyvät?',
          a: 'Käteinen, Visa, Mastercard, Smartum ja ePassi. Huomioithan, että Smartumilla ja ePassilla maksettaessa hintaan lisätään 2 € palvelumaksu.',
        },
        {
          q: 'Saanko Kela-korvausta?',
          a: 'Valitettavasti koulutetun hierojan palvelut eivät ole Kela-korvattavia. Hoidon voi maksaa suoraan tai yrityksen liikuntaeduilla.',
        },
        {
          q: 'Mitä jos en pääsekään paikalle?',
          a: 'Peruthan ajan viimeistään 24 tuntia ennen varattua aikaa. Myöhemmistä peruutuksista tai peruuttamattomasta poissaolosta veloitan hoidon hinnan.',
        },
      ],
    },
    {
      icon: 'HeartPulse',
      title: 'Yleistä',
      questions: [
        {
          q: 'Kuinka kauan olette toimineet?',
          a: 'Hieronta ja Kehonhuolto Andino on toiminut Kajaanissa vuodesta 2021 lähtien — jo yli 5 vuotta.',
        },
        {
          q: 'Missä sijaitsette?',
          a: 'Osoitteessa Onnelantie 1, 87100 Kajaani. Kajaanin keskustan tuntumassa, hyvät kulkuyhteydet.',
        },
        {
          q: 'Milloin olette auki?',
          a: 'Maanantaista perjantaihin klo 10:00 – 18:00. Kesäaikaan avoinna myös lauantaisin klo 11:00 – 14:00. Tarkista Vello-ajanvarauksesta vapaat ajat.',
        },
        {
          q: 'Hoidatteko lapsia?',
          a: 'Kyllä, hieron myös lapsia ikä- ja kehitystason mukaisesti. Alle 16-vuotiaat vain huoltajan suostumuksella.',
        },
        {
          q: 'Voiko tulla raskaana ollessa?',
          a: 'Kyllä, klassinen hieronta sopii erinomaisesti raskausaikana. Ilmoitathan raskaudestasi etukäteen, jotta voin räätälöidä hoidon turvalliseksi.',
        },
        { q: 'Onko teillä parkkipaikkoja?', a: 'Kyllä, kohteemme läheisyydessä on pysäköintitilaa.' },
      ],
    },
  ],
  bottom: {
    title: 'Etkö löytänyt vastausta?',
    text: 'Soita minulle tai lähetä sähköpostia. Vastaan mielelläni kaikkiin kysymyksiisi.',
    ctaPhone: 'Soita 050 550 9799',
    ctaContact: 'Yhteystiedot',
  },
};

/* ─────────────────────────── MEISTÄ ─────────────────────────── */

export const meista = {
  hero: {
    label: 'MEISTÄ',
    titlePrefix: '5+ vuotta ',
    titleEm: 'asiantuntevaa',
    titleSuffix: ' hierontaa',
    sub: 'Hieronta ja Kehonhuolto Andino on kajaanilainen hieronta-alan ammattilainen, joka auttaa sinua pääsemään eroon kivuista ja jännityksistä.',
  },
  story: {
    title: 'Tarina, joka alkoi Kajaanista',
    image: '/images/andino-tarina.jpg',
    imageAlt: 'Andy Nwannah — Hieronta ja Kehonhuolto Andino',
    paragraphs: [
      'Hieronta ja Kehonhuolto Andino perustettiin Kajaaniin yli 5 vuotta sitten. Alusta alkaen tavoitteenamme on ollut tarjota asiantuntevaa, yksilöllistä hierontaa ja kehonhuoltoa.',
      'Vuosien varrella olemme kehittäneet palvelutarjontaamme asiakkaidemme tarpeiden mukaisesti. Palveluihimme kuuluvat klassinen hieronta, urheiluhieronta, purentalihashieronta (TMD) ja intialainen päähieronta.',
      'Erityisosaamistamme on selvittää ja hoitaa pitkäkestoisia lihaskireyksiä, niska- ja selkävaivoja sekä stressiperäisiä jännitystiloja. Monet asiakkaamme tulevat pitkäkestoisten vaivojen kanssa, joihin muualta ei ole löytynyt apua.',
    ],
  },
  valuesTitle: 'Arvomme',
  values: [
    {
      icon: 'HeartPulse',
      title: 'Kokonaisvaltainen lähestyminen',
      desc: 'Tutkin kehoa kokonaisuutena. Kipu yhdessä kohdassa voi johtua jännityksestä toisella alueella. Hoidan aina syytä, oiretta.',
    },
    {
      icon: 'Shield',
      title: 'Rehellisyys',
      desc: 'Kerron aina rehellisesti, voinko auttaa. Jos vaiva vaatisi toisen ammattilaisen arviota, ohjaan eteenpäin.',
    },
    {
      icon: 'Users',
      title: 'Yksilöllisyys',
      desc: 'Jokainen asiakas on yksilö. Hieronnan tekniikka ja intensiteetti räätälöidään aina juuri sinun tarpeisiisi.',
    },
    {
      icon: 'Award',
      title: 'Ammattitaito',
      desc: '5+ vuoden kokemus ja jatkuva kouluttautuminen takaavat ajan tasalla olevan, turvallisen hoidon.',
    },
  ],
  approachTitle: 'Meidän lähestymistapamme',
  approach: [
    {
      num: '01',
      title: 'Kuuntelu',
      desc: 'Aloitan aina kuuntelemalla. Kerro vaivastasi vapaasti — jokainen yksityiskohta voi olla tärkeä hoidon suunnittelussa.',
    },
    {
      num: '02',
      title: 'Alkututkiminen',
      desc: 'Tutkin kehon tilaa — lihaskireydet, liikkuvuus, asento ja mahdolliset jännityskohdat.',
    },
    {
      num: '03',
      title: 'Syyn selvittäminen',
      desc: 'Etsin oireiden perimmäisen syyn. Kipu voi johtua yllättävistäkin yhteyksistä kehon eri osien välillä.',
    },
    {
      num: '04',
      title: 'Hoidon toteutus',
      desc: 'Räätälöin hierontamenetelmät juuri sinulle — klassista hierontaa, urheiluhierontaa, purentalihashierontaa tai päähierontaa.',
    },
    {
      num: '05',
      title: 'Kotiohjeet ja seuranta',
      desc: 'Annan tarvittaessa venyttely- ja liikuntaohjeita sekä seuraan edistymistäsi. Olen tukenasi koko matkan ajan.',
    },
  ],
  timelineTitle: 'Merkkipaalumme',
  timeline: [
    {
      year: '2021',
      text: 'Andy Nwannah perustaa Hieronta ja Kehonhuolto Andinon Kajaaniin — intohimoisena missiona auttaa paikallisia kipujen ja jännitysten kanssa',
    },
    { year: '2022', text: 'Asiakaskunta kasvaa vakiintuneeksi — moni asiakas tulee nyt suosittelun kautta' },
    { year: '2023', text: 'Urheiluhieronta lisätään palvelutarjontaan — aktiiviliikkujat ja urheilijat löytävät Andinon' },
    { year: '2024', text: 'Purentalihashieronta (TMD) otetaan osaksi erikoisosaamista — apua leukaperävaivoihin' },
    { year: '2025', text: 'Yli 1000 tyytyväistä asiakasta ja yli 40 viiden tähden Google-arvostelua' },
    { year: '2026', text: '5+ vuotta hierontaa Kajaanissa — edelleen samalla intohimolla ja ammattitaidolla' },
  ],
  stats: [
    { icon: 'Clock', num: '5+', label: 'Vuotta kokemusta' },
    { icon: 'HeartPulse', num: '4', label: 'Hoitomuotoa' },
    { icon: 'Users', num: '1000+', label: 'Hoidettua asiakasta' },
    { icon: 'Star', num: '4.9', label: 'Google-arvostelu' },
  ],
  testimonialsTitle: 'Asiakkaamme kertovat',
  testimonials: [
    {
      text: 'Sain vihdoin apua pitkittyneeseen niskakipuuni, johon muualta ei löytynyt ratkaisua. Andyn lähestymistapa on ammattimainen ja tuloksellinen.',
      author: 'Maria L.',
      location: 'Kajaani',
    },
    {
      text: 'Olen käynyt Andilla säännöllisesti vuosien varrella. Aina yhtä ammattimaista ja ystävällistä palvelua. Suosittelen lämpimästi kaikille Kajaanissa!',
      author: 'Tomi K.',
      location: 'Kajaani',
    },
    {
      text: 'Selkävaivani helpottivat jo ensimmäisen hoitokerran jälkeen. 5+ vuoden kokemus todella näkyy käsissä.',
      author: 'Anu R.',
      location: 'Kajaani',
    },
    {
      text: 'Asiantuntevaa, ystävällistä ja yksilöllistä hierontaa. Vello-ajanvaraus toimii helposti ja joustavasti.',
      author: 'Pekka S.',
      location: 'Sotkamo',
    },
    {
      text: 'Olkapäävaivani olivat vaivanneet minua pitkään. Andilla sain oikean hoidon ja ohjeistuksen. Kiitos!',
      author: 'Sari M.',
      location: 'Kajaani',
    },
  ],
  cta: {
    titlePrefix: 'Tule tutustumaan ',
    titleEm: 'henkilökohtaisesti',
    text: 'Olen täällä sinua varten. Varaa aika ja koe eron, jonka koulutettu hieroja tekee.',
    ctaPrimary: 'Varaa aika',
    ctaContact: 'Yhteystiedot',
  },
};

/* ─────────────────────── YHTEYSTIEDOT ──────────────────────── */

export const yhteystiedot = {
  hero: {
    label: 'YHTEYSTIEDOT',
    titlePrefix: 'Ota ',
    titleEm: 'yhteyttä',
    sub: 'Olen täällä sinua varten. Soita, lähetä sähköpostia tai tule käymään Kajaanissa.',
  },
  contactTitle: 'Yhteystiedot',
  contactCards: [
    { icon: 'MapPin', label: 'Osoite', value: 'Onnelantie 1, 87100 Kajaani', href: 'https://maps.google.com/?q=Onnelantie+1,+87100+Kajaani', external: true },
    { icon: 'Phone', label: 'Puhelin', value: '050 550 9799', href: 'tel:0505509799', external: false },
    { icon: 'Mail', label: 'Sähköposti', value: business.email, href: `mailto:${business.email}`, external: false },
  ],
  hoursTitle: 'Aukioloajat',
  hours: [
    { day: 'Maanantai', time: '10:00 – 18:00' },
    { day: 'Tiistai', time: '10:00 – 18:00' },
    { day: 'Keskiviikko', time: '10:00 – 18:00' },
    { day: 'Torstai', time: '10:00 – 18:00' },
    { day: 'Perjantai', time: '10:00 – 18:00' },
    { day: 'Lauantai', time: 'Kesäaikaan 11:00 – 14:00' },
    { day: 'Sunnuntai', time: 'Suljettu' },
  ],
  locationTitle: 'Sijainti',
  transportTitle: 'Miten pääset perille',
  transport: [
    {
      icon: 'Train',
      title: 'Julkisella liikenteellä',
      desc: 'Kajaanin keskustasta lyhyt kävelymatka. Paikallisliikenteen bussipysäkit lähistöllä.',
    },
    {
      icon: 'Car',
      title: 'Autolla',
      desc: 'Onnelantie 1 sijaitsee Kajaanin keskustan tuntumassa. Pysäköintitilaa löytyy läheltä.',
    },
    {
      icon: 'Accessibility',
      title: 'Esteettömyys',
      desc: 'Ota yhteyttä etukäteen, jos tarvitset esteettömyystietoa — autan mielelläni.',
    },
  ],
  payments: {
    title: 'Maksutavat',
    text: 'Käteismaksun lisäksi käyvät pankki- ja luottokortit sekä liikuntaedut. Smartumilla ja ePassilla maksettaessa hintaan lisätään 2 € palvelumaksu.',
    pills: ['Käteinen', 'Visa', 'Mastercard', 'Smartum (+2 €)', 'ePassi (+2 €)'],
  },
  cta: {
    title: 'Varaa aikasi tänään',
    text: 'Yksi soitto tai muutama klikkaus — ja olet matkalla kohti parempaa oloa.',
    ctaPrimary: 'Varaa aika',
    ctaPhone: '050 550 9799',
  },
};

/* ─────────────────────── YRITYKSILLE ───────────────────────── */

export const yrityksille = {
  hero: {
    label: 'TYÖHYVINVOINTI',
    titlePrefix: 'Työhyvinvointipalvelut ',
    titleEm: 'yrityksille',
    sub: 'Tarjoan yrityksille joustavia hieronta- ja kehonhuoltopalveluita joko työpaikalla tai vastaanotollani. Palvelu räätälöidään yrityksen koon, henkilöstön tarpeiden ja aikataulujen mukaan.',
    cta: 'Pyydä tarjous',
    ctaHref: `mailto:${business.email}?subject=Työhyvinvointipalvelut - tarjouspyyntö`,
  },
  howItWorksSection: {
    label: 'TOTEUTUS',
    titlePrefix: 'Näin palvelu ',
    titleEm: 'toimii',
  },
  howItWorks: [
    {
      icon: 'Building2',
      title: 'Työpaikallanne',
      desc: 'Voin tulla suoraan yrityksenne tiloihin, jolloin henkilöstö saa hoitoa ilman ylimääräistä matkustamista tai pitkiä poissaoloja työpäivästä.',
    },
    {
      icon: 'HeartPulse',
      title: 'Vastaanotolla',
      desc: 'Työntekijät voivat myös käydä vastaanotollani rauhallisessa ja täysin varustellussa hoitoympäristössä.',
    },
    {
      icon: 'Clock',
      title: 'Joustava aikataulu',
      desc: 'Palvelu voidaan toteuttaa kertaluonteisena hyvinvointipäivänä tai säännöllisenä viikko- tai kuukausipalveluna.',
    },
    {
      icon: 'Users',
      title: 'Räätälöity ratkaisu',
      desc: 'Jokaiselle yritykselle rakennetaan oma kokonaisuus henkilöstömäärän, toimialan ja tavoitteiden mukaan.',
    },
  ],
  forWhoSection: {
    label: 'TOIMIALAT',
    titlePrefix: 'Kenelle palvelu ',
    titleEm: 'sopii',
    titleSuffix: '?',
  },
  forWho: [
    { icon: 'Monitor', title: 'Toimistot ja asiantuntijatyö', desc: 'Pitkä istuminen aiheuttaa usein niska-, hartia- ja alaselkäongelmia.' },
    { icon: 'Construction', title: 'Rakennusala', desc: 'Fyysinen työ kuormittaa kehoa päivittäin.' },
    { icon: 'Factory', title: 'Teollisuus ja varastot', desc: 'Toistuvat työliikkeet lisäävät rasitusvammojen riskiä.' },
    { icon: 'HeartPulse', title: 'Terveydenhuolto', desc: 'Pitkät työvuorot ja fyysinen kuormitus.' },
    { icon: 'UtensilsCrossed', title: 'Ravintola-ala', desc: 'Työpäivät vietetään usein jaloilla.' },
    { icon: 'Briefcase', title: 'IT- ja finanssiala', desc: 'Stressi, kuormitus ja staattiset työasennot.' },
  ],
  benefitsSection: {
    label: 'HYÖDYT',
    titlePrefix: 'Miksi yritykset investoivat ',
    titleEm: 'työhyvinvointiin',
    titleSuffix: '?',
  },
  benefits: [
    { icon: 'TrendingDown', title: 'Vähemmän sairaspoissaoloja', desc: 'Fyysisesti hyvinvoivat työntekijät tarvitsevat harvemmin sairauspoissaoloja.' },
    { icon: 'Zap', title: 'Parempi työteho', desc: 'Kivuton ja palautunut työntekijä jaksaa paremmin.' },
    { icon: 'Users', title: 'Vahvempi henkilöstön sitoutuminen', desc: 'Hyvinvointiin panostaminen kertoo työntekijöille, että heistä välitetään.' },
    { icon: 'PiggyBank', title: 'Pitkän aikavälin säästöt', desc: 'Ennaltaehkäisevä hyvinvointi on usein edullisempaa kuin ongelmien korjaaminen myöhemmin.' },
  ],
  cta: {
    label: 'ALOITETAAN',
    titlePrefix: 'Aloitetaan maksuttomalla ',
    titleEm: 'kartoituksella',
    text: 'Käydään yhdessä läpi henkilöstönne tarpeet, yrityksen koko ja tavoitteet. Tämän pohjalta rakennan teille selkeän ehdotuksen sekä hinnoittelun.',
    checklist: ['Maksuton kartoitus', 'Ei sitoumuksia', 'Työpaikalla tai vastaanotolla', 'Räätälöity yrityksellenne'],
    ctaPrimary: 'Pyydä tarjous',
    ctaPhone: 'Soita 050 550 9799',
  },
};
