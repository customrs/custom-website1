import { useMemo, useState } from 'react';

const BRAND = {
  name: 'CUSTOM',
  email: 'office@custom.rs',
  phone: '+381 65 3085592',
  domain: 'www.custom.rs',
  paypalMe: 'https://www.paypal.com/paypalme/mandicigor',
  paypalDonate: 'https://www.paypal.com/donate/?hosted_button_id=YOUR_BUTTON_ID',
};

const navKeys = ['home', 'audio', 'translation', 'development', 'finance', 'engagement'];

const content = {
  en: {
    badge: 'Boutique, discreet, modular',
    brandStatement:
      'CUSTOM is a boutique consulting practice established by the Mandić family, bringing together distinct areas of expertise under a single standard: precision, discretion, and senior-level execution.',
    heroTitle: 'A boutique practice built on expertise, not volume.',
    heroText:
      'CUSTOM serves clients who value depth, judgment, and careful execution across high-end audio, translation and certified translation, international development, and nonprofit finance.',
    nav: {
      home: 'Home',
      audio: 'High-End Audio',
      translation: 'Translation',
      development: 'International Development',
      finance: 'Nonprofit Finance',
      engagement: 'Engagement & Payments',
    },
    credibility: [
      'Established by the Mandić family',
      'Boutique, discreet positioning',
      'English / Serbian interface',
      'PayPal-ready engagement flow',
    ],
    areasTitle: 'Areas of Practice',
    areasText:
      'Each area is presented with equal weight. The structure is designed to feel intentional, calm, and highly professional — never crowded, never improvised.',
    contact: 'Contact',
    back: 'Back to Home',
    open: 'Open area',
    proceed: 'Proceed with payment',
    donate: 'Donate',
    footerNote:
      'This production structure is modular: content, payment links, practice areas, and future functionality can be expanded without redesigning the entire site.',
    notes: 'Production notes',
    modular: 'Modular and editable structure',
    pageNoteTitle: 'Client-facing positioning',
    pageNote:
      'This section is written for future clients. It is intentionally not a CV summary, but a refined explanation of expertise, scope, and value.',
    engagementIntro:
      'CUSTOM supports consultations, project retainers, translation assignments, invoice settlement, and optional donations through a payment layer designed to remain flexible as the practice evolves.',
    notesList: [
      'Balanced four-pillar homepage structure',
      'Boutique and discreet brand tone',
      'Ready for PayPal links and future expansion',
      'Designed for editable production deployment',
    ],
  },
  sr: {
    badge: 'Boutique, diskretno, modularno',
    brandStatement:
      'CUSTOM je boutique konsultantska praksa koju je osnovala porodica Mandić, okupljajući različite oblasti ekspertize pod jednim standardom: preciznost, diskrecija i senior nivo izvršenja.',
    heroTitle: 'Boutique praksa zasnovana na ekspertizi, a ne na obimu.',
    heroText:
      'CUSTOM radi sa klijentima koji cene dubinu znanja, prosuđivanje i pažljivo izvršenje u oblastima high-end audio sistema, prevođenja i sudskog prevođenja, međunarodnog razvoja i neprofitnih finansija.',
    nav: {
      home: 'Početna',
      audio: 'High-End Audio',
      translation: 'Prevod',
      development: 'Međunarodni razvoj',
      finance: 'Neprofitne finansije',
      engagement: 'Angažovanje i plaćanja',
    },
    credibility: [
      'Osnovano od strane porodice Mandić',
      'Boutique i diskretno pozicioniranje',
      'Engleski / srpski interfejs',
      'PayPal spreman model angažovanja',
    ],
    areasTitle: 'Oblasti prakse',
    areasText:
      'Svaka oblast predstavljena je sa jednakom težinom. Struktura je osmišljena da deluje namerno, smireno i visoko profesionalno — nikada prenatrpano, nikada improvizovano.',
    contact: 'Kontakt',
    back: 'Nazad na početnu',
    open: 'Otvori oblast',
    proceed: 'Nastavi na plaćanje',
    donate: 'Doniraj',
    footerNote:
      'Ova produkciona struktura je modularna: sadržaj, linkovi za plaćanje, oblasti prakse i buduća funkcionalnost mogu se širiti bez redizajna celog sajta.',
    notes: 'Napomene za produkciju',
    modular: 'Modularna i prilagodljiva struktura',
    pageNoteTitle: 'Klijentsko pozicioniranje',
    pageNote:
      'Ova sekcija je pisana za buduće klijente. Namerno nije rezime CV-a, već rafinisano objašnjenje ekspertize, opsega rada i vrednosti.',
    engagementIntro:
      'CUSTOM podržava konsultacije, projektne retainere, prevodilačke angažmane, izmirenje faktura i opciono donacije kroz sloj plaćanja osmišljen da ostane fleksibilan kako praksa raste.',
    notesList: [
      'Uravnotežena struktura početne sa četiri stuba',
      'Boutique i diskretan ton brenda',
      'Spremno za PayPal linkove i buduće širenje',
      'Dizajnirano za prilagodljivu produkcionu objavu',
    ],
  },
};

const practiceAreas = {
  audio: {
    title: {
      en: 'High-End Audio',
      sr: 'High-End Audio',
    },
    summary: {
      en: 'Consulting, system judgment, repair coordination, and long-term performance thinking for serious audio clients.',
      sr: 'Konsalting, sistemsko prosuđivanje, koordinacija popravki i dugoročno razmišljanje o performansama za ozbiljne audio klijente.',
    },
    sections: {
      en: [
        {
          title: 'Positioning',
          text: 'CUSTOM approaches high-end audio as a field of judgment, not merchandising. The emphasis is on system coherence, crossover thinking, component matching, listening priorities, and long-term satisfaction rather than short-term excitement.',
        },
        {
          title: 'Scope of Work',
          text: 'Services include loudspeaker project advisory, crossover and integration guidance, system matching, technical review, setup optimization, and coordination of repair and servicing where appropriate. Support can be provided in English, Serbian, Spanish, and French.',
        },
        {
          title: 'Client Value',
          text: 'With more than 30 years of experience in the audio field, the value offered is perspective: what to prioritize, what to avoid, and how to make technical decisions that remain satisfying over time.',
        },
      ],
      sr: [
        {
          title: 'Pozicioniranje',
          text: 'CUSTOM pristupa high-end audio oblasti kao polju prosuđivanja, a ne prodaje. Naglasak je na koherentnosti sistema, razmišljanju o skretnicama, usklađivanju komponenti, prioritetima slušanja i dugoročnom zadovoljstvu, a ne kratkoročnom efektu.',
        },
        {
          title: 'Opseg rada',
          text: 'Usluge obuhvataju savetovanje za projekte zvučnika, smernice za skretnice i integraciju, usklađivanje sistema, tehnički pregled, optimizaciju postavke i koordinaciju popravki i servisa kada je potrebno. Podrška je dostupna na engleskom, srpskom, španskom i francuskom jeziku.',
        },
        {
          title: 'Vrednost za klijenta',
          text: 'Sa više od 30 godina iskustva u audio oblasti, vrednost koja se nudi jeste perspektiva: šta postaviti kao prioritet, šta izbeći i kako donositi tehničke odluke koje ostaju ispravne i zadovoljavajuće tokom vremena.',
        },
      ],
    },
  },
  translation: {
    title: {
      en: 'Translation & Certified Translation',
      sr: 'Prevod i sudsko prevođenje',
    },
    summary: {
      en: 'Professional language services shaped for legal, technical, institutional, and multilingual environments.',
      sr: 'Profesionalne jezičke usluge oblikovane za pravna, tehnička, institucionalna i višejezična okruženja.',
    },
    sections: {
      en: [
        {
          title: 'Positioning',
          text: 'This practice area is built around precision, contextual understanding, and reliability. It is designed for clients who require more than literal translation — especially when legal, institutional, or technical nuance matters.',
        },
        {
          title: 'Scope of Work',
          text: 'Services include certified translation, interpretation, legal and technical documentation support, and multilingual communication for complex professional settings. The tone of delivery is careful, accurate, and institutionally aware.',
        },
        {
          title: 'Client Value',
          text: 'The advantage lies in experienced judgment across public-sector, development, legal, and technical settings — helping clients communicate correctly, credibly, and without avoidable friction.',
        },
      ],
      sr: [
        {
          title: 'Pozicioniranje',
          text: 'Ova oblast prakse zasniva se na preciznosti, razumevanju konteksta i pouzdanosti. Namenjena je klijentima kojima je potrebno više od doslovnog prevoda — naročito kada su pravne, institucionalne ili tehničke nijanse važne.',
        },
        {
          title: 'Opseg rada',
          text: 'Usluge uključuju sudsko prevođenje, usmeno prevođenje, podršku za pravnu i tehničku dokumentaciju i višejezičnu komunikaciju u složenim profesionalnim okruženjima. Način rada je pažljiv, precizan i usklađen sa institucionalnim kontekstom.',
        },
        {
          title: 'Vrednost za klijenta',
          text: 'Prednost leži u iskusnom prosuđivanju kroz javni sektor, razvojne, pravne i tehničke kontekste — pomažući klijentima da komuniciraju ispravno, kredibilno i bez nepotrebnih nesporazuma.',
        },
      ],
    },
  },
  development: {
    title: {
      en: 'International Development',
      sr: 'Međunarodni razvoj',
    },
    summary: {
      en: 'Advisory support for donor-facing, institutionally complex, and implementation-sensitive work.',
      sr: 'Savetodavna podrška za donatorski orijentisan, institucionalno složen i implementaciono osetljiv rad.',
    },
    sections: {
      en: [
        {
          title: 'Positioning',
          text: 'CUSTOM supports international development work where good intentions are not enough and operating discipline matters. The focus is on practical structuring, donor-aware execution, and systems that work under pressure.',
        },
        {
          title: 'Scope of Work',
          text: 'Support includes project setup logic, implementation support, coordination structures, donor-facing preparation, and operational problem-solving in environments where compliance and delivery must coexist.',
        },
        {
          title: 'Client Value',
          text: 'With more than 20 years of experience in donor-funded and internationally managed environments, the value lies in helping projects run with clarity, calm, and operational credibility.',
        },
      ],
      sr: [
        {
          title: 'Pozicioniranje',
          text: 'CUSTOM podržava rad u međunarodnom razvoju tamo gde dobre namere nisu dovoljne i gde je operativna disciplina ključna. Fokus je na praktičnom strukturiranju, izvođenju uz razumevanje donatorskih zahteva i sistemima koji funkcionišu pod pritiskom.',
        },
        {
          title: 'Opseg rada',
          text: 'Podrška uključuje logiku postavljanja projekata, podršku implementaciji, koordinacione strukture, pripremu prema donatorima i operativno rešavanje problema u okruženjima gde usklađenost i isporuka moraju ići zajedno.',
        },
        {
          title: 'Vrednost za klijenta',
          text: 'Sa više od 20 godina iskustva u donatorski finansiranim i međunarodno vođenim okruženjima, vrednost se ogleda u tome što projekti funkcionišu jasnije, smirenije i sa operativnim kredibilitetom.',
        },
      ],
    },
  },
  finance: {
    title: {
      en: 'Nonprofit Finance',
      sr: 'Neprofitne finansije',
    },
    summary: {
      en: 'Financial structuring, compliance logic, and reporting discipline for regulated and donor-driven environments.',
      sr: 'Finansijsko strukturiranje, logika usklađenosti i disciplina izveštavanja za regulisana i donatorski vođena okruženja.',
    },
    sections: {
      en: [
        {
          title: 'Positioning',
          text: 'This practice area is designed for organizations that need financial systems to be both compliant and workable. The emphasis is not only on rules, but on building financial operations that support real implementation.',
        },
        {
          title: 'Scope of Work',
          text: 'Support includes budgeting, forecasting, grant lifecycle thinking, internal controls, audit readiness, reporting structure, and compliance-sensitive financial planning.',
        },
        {
          title: 'Client Value',
          text: 'With more than 20 years of experience in nonprofit and donor-regulated finance, clients gain structure, foresight, and stronger control over systems that are often treated as purely administrative.',
        },
      ],
      sr: [
        {
          title: 'Pozicioniranje',
          text: 'Ova oblast prakse namenjena je organizacijama kojima su potrebni finansijski sistemi koji su i usklađeni i praktično upotrebljivi. Naglasak nije samo na pravilima, već na izgradnji finansijskih operacija koje podržavaju stvarnu implementaciju.',
        },
        {
          title: 'Opseg rada',
          text: 'Podrška uključuje budžetiranje, projekcije, razmišljanje o celom ciklusu grantova, interne kontrole, pripremu za revizije, strukturu izveštavanja i finansijsko planiranje osetljivo na usklađenost.',
        },
        {
          title: 'Vrednost za klijenta',
          text: 'Sa više od 20 godina iskustva u neprofitnim i donatorski regulisanim finansijama, klijenti dobijaju strukturu, predviđanje i jaču kontrolu nad sistemima koji se često tretiraju kao čisto administrativni.',
        },
      ],
    },
  },
};

const engagementItems = {
  en: [
    {
      title: 'Consultation Session',
      text: 'Suitable for focused advisory work across any area of practice.',
    },
    {
      title: 'Project Retainer / Deposit',
      text: 'For longer engagements requiring continuity, preparation, or phased delivery.',
    },
    {
      title: 'Invoice Settlement',
      text: 'For agreed assignments, translations, or project-based work.',
    },
    {
      title: 'Support / Donation',
      text: 'Optional support flow via PayPal, configurable in the live version.',
    },
  ],
  sr: [
    {
      title: 'Konsultantska sesija',
      text: 'Pogodno za fokusirani savetodavni rad u bilo kojoj oblasti prakse.',
    },
    {
      title: 'Projektni retainer / depozit',
      text: 'Za duže angažmane koji zahtevaju kontinuitet, pripremu ili faznu isporuku.',
    },
    {
      title: 'Izmirenje fakture',
      text: 'Za dogovorene angažmane, prevode ili projektni rad.',
    },
    {
      title: 'Podrška / donacija',
      text: 'Opcioni tok podrške putem PayPal-a, podesiv u live verziji.',
    },
  ],
};

function Header({ lang, setLang, page, setPage }) {
  const t = content[lang];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand" onClick={() => setPage('home')}>
          <img src="/logo.png" alt="CUSTOM logo" className="brand-logo" />
          <div>
            <div className="brand-name">CUSTOM</div>
            <div className="brand-subtitle">Boutique Consulting Practice</div>
          </div>
        </button>

        <nav className="desktop-nav">
          {navKeys.map((key) => (
            <button
              key={key}
              className={page === key ? 'nav-link active' : 'nav-link'}
              onClick={() => setPage(key)}
            >
              {t.nav[key]}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switcher">
            <button
              className={lang === 'en' ? 'lang-btn active' : 'lang-btn'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              className={lang === 'sr' ? 'lang-btn active' : 'lang-btn'}
              onClick={() => setLang('sr')}
            >
              SR
            </button>
          </div>
          <a className="primary-btn small" href={BRAND.paypalMe} target="_blank" rel="noreferrer">
            PayPal
          </a>
        </div>
      </div>
    </header>
  );
}

function SectionCard({ title, text }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [page, setPage] = useState('home');

  const t = useMemo(() => content[lang], [lang]);
  const activeArea = practiceAreas[page];

  return (
    <div className="app-shell">
      <Header lang={lang} setLang={setLang} page={page} setPage={setPage} />

      {page === 'home' && (
        <main>
          <section className="hero-section">
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />
            <div className="container hero-grid">
              <div>
                <div className="eyebrow">{t.badge}</div>
                <h1>{t.heroTitle}</h1>
                <p className="lead">{t.brandStatement}</p>
                <p className="sublead">{t.heroText}</p>

                <div className="hero-actions">
                  <button className="primary-btn" onClick={() => setPage('engagement')}>
                    {t.nav.engagement}
                  </button>
                  <a className="secondary-btn" href={BRAND.paypalDonate} target="_blank" rel="noreferrer">
                    {t.donate}
                  </a>
                </div>

                <div className="cred-grid">
                  {t.credibility.map((item) => (
                    <div key={item} className="cred-item">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="card feature-card">
                <div className="feature-header">
                  <img src="/logo.png" alt="CUSTOM logo" className="feature-logo" />
                  <div>
                    <div className="feature-title">CUSTOM</div>
                    <div className="feature-subtitle">{BRAND.domain}</div>
                  </div>
                </div>

                <div className="feature-list">
                  {Object.keys(practiceAreas).map((key) => (
                    <div className="feature-item" key={key}>
                      <div className="feature-item-title">{practiceAreas[key].title[lang]}</div>
                      <div className="feature-item-text">{practiceAreas[key].summary[lang]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="container areas-section">
            <div className="section-head">
              <div className="section-label">{t.areasTitle}</div>
              <h2> {lang === 'en' ? 'Equal structure, distinct expertise' : 'Jednaka struktura, posebna ekspertiza'} </h2>
              <p>{t.areasText}</p>
            </div>

            <div className="grid-four">
              {Object.keys(practiceAreas).map((key) => (
                <div className="card area-card" key={key}>
                  <h3>{practiceAreas[key].title[lang]}</h3>
                  <p>{practiceAreas[key].summary[lang]}</p>
                  <button className="text-link" onClick={() => setPage(key)}>
                    {t.open} <span>→</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {activeArea && (
        <main className="container inner-page">
          <button className="back-btn" onClick={() => setPage('home')}>
            {t.back}
          </button>

          <div className="inner-grid">
            <div className="card intro-card">
              <h1>{activeArea.title[lang]}</h1>
              <p className="lead small">{activeArea.summary[lang]}</p>
              <div className="note-box">
                <strong>{t.pageNoteTitle}</strong>
                <p>{t.pageNote}</p>
              </div>
            </div>

            <div className="stack">
              {activeArea.sections[lang].map((section) => (
                <SectionCard key={section.title} title={section.title} text={section.text} />
              ))}
            </div>
          </div>
        </main>
      )}

      {page === 'engagement' && (
        <main className="container inner-page">
          <button className="back-btn" onClick={() => setPage('home')}>
            {t.back}
          </button>

          <div className="inner-grid">
            <div className="card intro-card">
              <h1>{t.nav.engagement}</h1>
              <p className="lead small">{t.engagementIntro}</p>
              <div className="hero-actions compact">
                <a className="primary-btn" href={BRAND.paypalMe} target="_blank" rel="noreferrer">
                  {t.proceed}
                </a>
                <a className="secondary-btn" href={BRAND.paypalDonate} target="_blank" rel="noreferrer">
                  {t.donate}
                </a>
              </div>
            </div>

            <div className="grid-two">
              {engagementItems[lang].map((item) => (
                <SectionCard key={item.title} title={item.title} text={item.text} />
              ))}
            </div>
          </div>
        </main>
      )}

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand-name footer-brand">CUSTOM</div>
            <p className="footer-copy">{t.brandStatement}</p>
          </div>
          <div>
            <div className="footer-title">{t.contact}</div>
            <div className="footer-item">{BRAND.email}</div>
            <div className="footer-item">{BRAND.phone}</div>
            <div className="footer-item">{BRAND.domain}</div>
          </div>
          <div>
            <div className="footer-title">{t.notes}</div>
            <ul className="footer-list">
              {t.notesList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="footer-copy">{t.footerNote}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
