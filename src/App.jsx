import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, X } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal.js";

const showAffiliates = false;
const copyright = "© 2027 KAN Group";

const sectors = [
  { slug: "insaat", tone: "246,190,18", image: "/img/fields/field-construction-site.jpg", loop: "/img/constructionloop.mp4" },
  { slug: "gayrimenkul", tone: "0,124,140", dotIdle: 0.9, image: "/img/fields/field-real-estate.jpg", loop: "/img/estateloop.mp4" },
  { slug: "enerji", tone: "146,92,255", image: "/img/fields/field-energy.jpg" },
  { slug: "dijital-teknolojiler", tone: "52,108,255", image: "/img/fields/field-digital-design.jpg", loop: "/img/webloop.mp4" },
  { slug: "gastronomi", tone: "52,210,106", image: "/img/fields/field-gastronomy.jpg", loop: "/img/foodloop.mp4" },
  { slug: "uluslararasi-ticaret", tone: "232,112,32", image: "/img/fields/field-trade-quay.jpg", loop: "/img/shiploop.mp4" },
];

const alternatives = [
  { number: 1, video: true },
  { number: 2, glow: "rays" },
  { number: 3, glow: "bright" },
  { number: 4, glow: "marks" },
  { number: 5, compact: true, pageOnly: true },
];

const data = {
  tr: {
    slogan: "Stratejik yatırımlar. Sürdürülebilir büyüme. Kalıcı değer.",
    discover: "Grubu keşfet",
    corporateTitle: "KURUMSAL",
    corporateText: "Bugünün yatırımları, yarının değerleri. Farklı sektörlerde uzun vadeli değer yaratmayı hedefleyen, stratejik yatırım ve iştirak odaklı bir şirketler grubu.",
    corporateButton: "Sektörlerimiz",
    sectorsTitle: "SEKTÖRLER",
    affiliatesTitle: "İŞTİRAKLERİMİZ",
    affiliatesText: "Grubumuz bünyesindeki şirketler ve iştirakler yakında burada.",
    allSectors: "Tüm sektörler",
    previous: "Önceki",
    next: "Sonraki",
    close: "Kapat",
    backToTop: "BAŞA DÖN",
    altLabel: "Alternatif",
    altModalLabel: "Alternatif Modal",
    description: "KAN Group — İnşaat, gayrimenkul, enerji, dijital teknolojiler, gastronomi ve uluslararası ticaret.",
    fields: [
      { title: "İnşaat", sub: "Konut · Ticari Yapı", text: "Fikri sağlam temellere, projeyi yaşayan yapılara dönüştürüyoruz." },
      { title: "Gayrimenkul", sub: "Geliştirme · Yönetim", text: "Konum, yapı ve potansiyeli bir araya getiren kalıcı değerler." },
      { title: "Enerji", sub: "Yenilenebilir · Verimlilik", text: "Geleceğin ihtiyaçlarına yönelik sürdürülebilir enerji yatırımları." },
      { title: "Dijital Teknolojiler", sub: "Yazılım · Web", text: "Dijital dünyanın hızını geleceğe dönük markalara dönüştürüyoruz." },
      { title: "Gastronomi", sub: "Restoran · Gıda", text: "Lezzeti, kaliteyi ve deneyimi bir araya getiren gastronomi yatırımları." },
      { title: "Uluslararası Ticaret", sub: "Nakliye · İthalat-İhracat", text: "Sınırları aşan lojistik ve güvenilir ticaret akışları." },
    ],
  },
  de: {
    slogan: "Strategische Investitionen. Nachhaltiges Wachstum. Bleibende Werte.",
    discover: "Gruppe entdecken",
    corporateTitle: "UNTERNEHMEN",
    corporateText: "Die Investitionen von heute, die Werte von morgen. Eine Unternehmensgruppe mit Fokus auf strategische Investitionen und Beteiligungen, die in verschiedenen Branchen langfristige Werte schaffen will.",
    corporateButton: "Unsere Sektoren",
    sectorsTitle: "SEKTOREN",
    affiliatesTitle: "BETEILIGUNGEN",
    affiliatesText: "Die Unternehmen und Beteiligungen unserer Gruppe stellen wir hier in Kürze vor.",
    allSectors: "Alle Sektoren",
    previous: "Zurück",
    next: "Weiter",
    close: "Schließen",
    backToTop: "NACH OBEN",
    altLabel: "Alternative",
    altModalLabel: "Alternative Modal",
    description: "KAN Group — Bau, Immobilien, Energie, digitale Technologien, Gastronomie und internationaler Handel.",
    fields: [
      { title: "Bau", sub: "Wohnbau · Gewerbebau", text: "Wir machen aus Ideen solide Fundamente und lebendige Räume." },
      { title: "Immobilien", sub: "Entwicklung · Verwaltung", text: "Beständige Werte aus Standort, Struktur und Potenzial." },
      { title: "Energie", sub: "Erneuerbar · Effizienz", text: "Nachhaltige Energieinvestitionen für den Bedarf von morgen." },
      { title: "Digitale Technologien", sub: "Software · Web", text: "Wir verwandeln digitale Geschwindigkeit in zukunftsorientierte Marken." },
      { title: "Gastronomie", sub: "Restaurant · Lebensmittel", text: "Gastronomie-Investitionen, die Geschmack, Qualität und Erlebnis vereinen." },
      { title: "Internationaler Handel", sub: "Transport · Import-Export", text: "Grenzenlose Logistik und verlässliche Handelsströme." },
    ],
  },
  en: {
    slogan: "Strategic investments. Sustainable growth. Lasting value.",
    discover: "Explore the group",
    corporateTitle: "CORPORATE",
    corporateText: "Today’s investments, tomorrow’s value. A group of companies focused on strategic investments and holdings, aiming to create long-term value across different sectors.",
    corporateButton: "Our sectors",
    sectorsTitle: "SECTORS",
    affiliatesTitle: "AFFILIATES",
    affiliatesText: "The companies and holdings within our group will be presented here soon.",
    allSectors: "All sectors",
    previous: "Previous",
    next: "Next",
    close: "Close",
    backToTop: "BACK TO TOP",
    altLabel: "Alternative",
    altModalLabel: "Alternative Modal",
    description: "KAN Group — Construction, real estate, energy, digital technologies, gastronomy and international trade.",
    fields: [
      { title: "Construction", sub: "Residential · Commercial", text: "Turning ideas into solid foundations and living spaces." },
      { title: "Real estate", sub: "Development · Management", text: "Lasting value from location, structure and potential." },
      { title: "Energy", sub: "Renewables · Efficiency", text: "Sustainable energy investments for tomorrow’s needs." },
      { title: "Digital Technologies", sub: "Software · Web", text: "Turning digital speed into future-facing brands." },
      { title: "Gastronomy", sub: "Restaurants · Food", text: "Gastronomy investments that bring together taste, quality and experience." },
      { title: "International Trade", sub: "Transport · Import-Export", text: "Cross-border logistics and reliable trade flows." },
    ],
  },
};

const sectorHref = (sector, alt) => (alt ? `#/alternatif-${alt.number}/${sector.slug}` : `#/sektor/${sector.slug}`);

function readRoute() {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#\/(?:sektor|alternatif-(\d+))\/([a-z-]+)$/);
  if (!match) return null;
  const index = sectors.findIndex((sector) => sector.slug === match[2]);
  const alt = match[1] ? alternatives.find((item) => item.number === Number(match[1])) : null;
  if (index < 0 || alt === undefined) return null;
  return { index, alt };
}

function withDots(text) {
  return text.split(" · ").map((part, n, all) => (
    <span key={part}>
      {part}
      {n < all.length - 1 ? <i> · </i> : null}
    </span>
  ));
}

function KanLogo() {
  return (
    <span className="kan-logo" role="img" aria-label="KAN Group">
      <span className="kan-mark-plate" aria-hidden="true">
        <svg className="kan-mark" viewBox="0 0 207 185">
          <defs>
            <linearGradient id="kan-mark-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2c2c2c" />
              <stop offset="1" stopColor="#0f0f0f" />
            </linearGradient>
            <linearGradient id="kan-mark-base" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#bdb2a5" />
              <stop offset=".55" stopColor="#a1968a" />
              <stop offset="1" stopColor="#8a7f73" />
            </linearGradient>
          </defs>
          <path fill="url(#kan-mark-top)" d="M77 0H171L0 185V80Z" />
          <path fill="url(#kan-mark-base)" d="M116 82L207 185H121L71 131Z" />
        </svg>
      </span>
      <span className="kan-rule" aria-hidden="true" />
      <span className="kan-word" aria-hidden="true">
        <b>KAN</b>
        <span>Group</span>
      </span>
    </span>
  );
}

function TopBar({ t, language, setLanguage, home, backHref = "#sektorler" }) {
  return (
    <div className="landing-top">
      {home ? (
        <KanLogo />
      ) : (
        <a className="logo-link" href="#">
          <KanLogo />
        </a>
      )}
      <span className="bar-right">
        {home ? null : (
          <a className="bar-back" href={backHref}>
            <ArrowLeft size={15} />
            {t.allSectors}
          </a>
        )}
        <span className="hero-languages">
          {['tr', 'de', 'en'].map((code) => (
            <button key={code} type="button" className={language === code ? "active" : ""} onClick={() => setLanguage(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </span>
      </span>
    </div>
  );
}

function SectorPanel({ sector, field, index, video = false, glow, compact = false, Heading = "h2", photoNote, children }) {
  return (
    <section className={`activity${index % 2 ? " activity-flip" : ""}${compact ? " activity-compact" : ""}`}>
      <figure className="activity-photo">
        {video && sector.loop ? <video src={sector.loop} autoPlay muted loop playsInline /> : <img src={sector.image} alt="" />}
        {photoNote}
      </figure>
      <div className="activity-copy" style={{ "--tone": sector.tone }}>
        <span className={glow ? `activity-glow activity-glow-${glow}` : "activity-glow"} aria-hidden="true" />
        {glow === "marks" ? <span className={`activity-marks marks-${sector.slug}`} aria-hidden="true" /> : null}
        <Heading className="activity-title">{field.title}</Heading>
        {field.sub ? <p className="activity-sub">{withDots(field.sub)}</p> : null}
        <p className="activity-text">{field.text}</p>
      </div>
      {children}
    </section>
  );
}

function SectorCard({ sector, field, href, onOpen }) {
  const body = (
    <>
      <span className="sector-card-photo">
        <img src={sector.image} alt="" loading="lazy" />
      </span>
      <span className="sector-card-body">
        <span className="sector-card-title">{field.title}</span>
        {field.sub ? <span className="sector-card-sub">{withDots(field.sub)}</span> : null}
        <ArrowUpRight className="sector-card-arrow" size={16} aria-hidden="true" />
      </span>
    </>
  );
  const style = { "--tone": sector.tone, "--dot-idle": sector.dotIdle ?? 0.5 };
  return href ? (
    <a className="sector-card" href={href} style={style}>
      {body}
    </a>
  ) : (
    <button type="button" className="sector-card" style={style} onClick={onOpen}>
      {body}
    </button>
  );
}

function SectorGrid({ t, alt, onOpen }) {
  return (
    <ul className="sector-grid">
      {sectors.map((sector, i) => (
        <li key={sector.slug}>
          <SectorCard
            sector={sector}
            field={t.fields[i]}
            href={onOpen ? undefined : sectorHref(sector, alt)}
            onOpen={onOpen ? () => onOpen(i) : undefined}
          />
        </li>
      ))}
    </ul>
  );
}

function SectorModal({ t, index, alt, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      if (dialog.open) dialog.close();
    };
  }, []);
  const field = t.fields[index];
  return (
    <dialog
      ref={ref}
      className="sector-modal"
      aria-label={field.title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className="sector-modal-close" onClick={onClose} aria-label={t.close}>
        <X size={22} />
      </button>
      <SectorPanel sector={sectors[index]} field={field} index={index} video={alt.video} glow={alt.glow} compact={alt.compact} />
    </dialog>
  );
}

function Footer({ t }) {
  return (
    <footer className="site-footer">
      <span>{copyright}</span>
      <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
        {t.backToTop}
        <ArrowUp size={15} />
      </button>
    </footer>
  );
}

function HomePage({ t, language, setLanguage }) {
  const [modal, setModal] = useState(null);
  return (
    <main>
      <section className="landing" id="top">
        <video className="landing-art" src="/img/karloop.mp4" autoPlay muted loop playsInline />
        <div className="landing-shade" />
        <div className="landing-grain" />
        <TopBar t={t} language={language} setLanguage={setLanguage} home />
        <div className="landing-stage">
          <h1 className="cine-title">
            <span className="cine-line">KAN</span>
            <span className="cine-group">Group</span>
          </h1>
          <p className="landing-line">{t.slogan}</p>
          <a href="#kurumsal" className="landing-scroll">
            {t.discover}
            <ArrowDown size={16} />
          </a>
        </div>
      </section>

      <section className="band profile-block" id="kurumsal">
        <figure className="photo photo-profile">
          <video src="/img/nanoloop.mp4" autoPlay muted loop playsInline />
        </figure>
        <div className="profile-copy">
          <p className="eyebrow">KAN GROUP</p>
          <h2>{t.corporateTitle}</h2>
          <p>{t.corporateText}</p>
          <a className="silver-button" href="#sektorler">
            {t.corporateButton}
            <ArrowDown size={18} />
          </a>
        </div>
      </section>

      <section className="sectors" id="sektorler">
        <h2 className="sectors-heading">{t.sectorsTitle}</h2>
        <SectorGrid t={t} />
      </section>

      {showAffiliates ? (
        <section className="band affiliates-block" id="istiraklerimiz">
          <h2>{t.affiliatesTitle}</h2>
          <p>{t.affiliatesText}</p>
        </section>
      ) : null}

      <Footer t={t} />

      {alternatives.map((alt) => (
        <React.Fragment key={alt.number}>
          <section className="sectors sectors-alt" id={`alternatif-${alt.number}`}>
            <p className="sectors-alt-label">
              {t.altLabel} {alt.number}
            </p>
            <h2 className="sectors-heading">{t.sectorsTitle}</h2>
            <SectorGrid t={t} alt={alt} />
          </section>
          {alt.pageOnly ? null : (
            <section className="sectors sectors-alt" id={`alternatif-modal-${alt.number}`}>
              <p className="sectors-alt-label">
                {t.altModalLabel} {alt.number}
              </p>
              <h2 className="sectors-heading">{t.sectorsTitle}</h2>
              <SectorGrid t={t} alt={alt} onOpen={(index) => setModal({ index, alt })} />
            </section>
          )}
        </React.Fragment>
      ))}

      {modal ? <SectorModal t={t} index={modal.index} alt={modal.alt} onClose={() => setModal(null)} /> : null}
    </main>
  );
}

function SectorPage({ t, index, alt, language, setLanguage }) {
  const previous = (index + sectors.length - 1) % sectors.length;
  const next = (index + 1) % sectors.length;
  return (
    <main className="sector-page">
      <TopBar t={t} language={language} setLanguage={setLanguage} backHref={alt ? `#alternatif-${alt.number}` : undefined} />
      <SectorPanel
        sector={sectors[index]}
        field={t.fields[index]}
        index={index}
        video={alt?.video}
        glow={alt?.glow}
        compact={alt?.compact}
        Heading="h1"
        photoNote={<span className="sector-nav-copy">{copyright}</span>}
      >
        <nav className="sector-nav">
          <a href={sectorHref(sectors[previous], alt)} style={{ "--tone": sectors[previous].tone }}>
            <ArrowLeft size={16} />
            <span>
              {t.previous}
              <span className="sector-nav-name">
                : <strong>{t.fields[previous].title}</strong>
              </span>
            </span>
          </a>
          <a href={sectorHref(sectors[next], alt)} style={{ "--tone": sectors[next].tone }}>
            <span>
              {t.next}
              <span className="sector-nav-name">
                : <strong>{t.fields[next].title}</strong>
              </span>
            </span>
            <ArrowRight size={16} />
          </a>
        </nav>
      </SectorPanel>
    </main>
  );
}

export default function App() {
  const [language, setLanguage] = useState(() => (typeof window !== "undefined" ? localStorage.getItem("kan-language") || "tr" : "tr"));
  const [route, setRoute] = useState(readRoute);
  const firstRoute = useRef(true);
  const t = data[language];
  const routeKey = route ? `${route.alt?.number ?? 0}-${sectors[route.index].slug}` : "home";
  useScrollReveal(routeKey);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const anchor = route === null ? document.getElementById(window.location.hash.slice(1)) : null;
    if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [routeKey]);

  useEffect(() => {
    localStorage.setItem("kan-language", language);
    document.documentElement.lang = language;
    document.title = route === null ? `KAN Group | ${t.slogan}` : `${t.fields[route.index].title} | KAN Group`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
  }, [language, route, t]);

  return (
    <div className="group-site">
      {route === null ? (
        <HomePage t={t} language={language} setLanguage={setLanguage} />
      ) : (
        <SectorPage t={t} index={route.index} alt={route.alt} language={language} setLanguage={setLanguage} />
      )}
    </div>
  );
}
