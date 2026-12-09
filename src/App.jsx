import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal.js";

const data = {
  tr: {
hero: "Birlikte büyüyen bir dünya.", discover: "Grubu keşfet", profile: "Şirket profili", profileText: "12YIL Group, farklı sektörlerde değer üreten şirketleri ve ortaklıkları tek bir vizyon etrafında bir araya getirir.", profileButton: "Daha fazla bilgi", roster: "Referanslar", rosterText: "İlk günden beri güvenilir iş birlikleri kuruyor, birlikte büyüyen ilişkiler geliştiriyoruz.", quote: "İyi işler, doğru ortaklıklarla büyür.", quoteBy: "12YIL GROUP", contact: "Birlikte çalışalım", contactLabel: "İLETİŞİM", rosterLabel: "REFERANSLAR", backToTop: "BAŞA DÖN", altLabel: "Alternatif", description: "12YIL Group — Nakliye, ithalat ihracat, web digital, yatırım, gayrimenkul, inşaat ve gıda sanayii.", email: "info@12yilgroup.com", fields: [['Nakliye · İthalat · İhracat','Sınırları aşan lojistik ve güvenilir ticaret akışları.'],['Web · Digital','Dijital dünyanın hızını geleceğe dönük markalara dönüştürüyoruz.'],['Yatırım','Uzun vadeli düşünce ve değer üreten yatırımlar.'],['Gayrimenkul','Konum, yapı ve potansiyeli bir araya getiren kalıcı değerler.'],['İnşaat','Fikri sağlam temellere, projeyi yaşayan yapılara dönüştürüyoruz.'],['Gıda Sanayii','Üretimden tedarike sürdürülebilir büyüme.']]
  },
  de: {
hero: "Gemeinsam wachsende Welten.", discover: "Gruppe entdecken", profile: "Unternehmensprofil", profileText: "12YIL Group verbindet Unternehmen und Partnerschaften aus verschiedenen Branchen rund um eine gemeinsame Vision.", profileButton: "Mehr erfahren", roster: "Referenzen", rosterText: "Seit dem ersten Tag schaffen wir verlässliche Partnerschaften und Beziehungen, die gemeinsam wachsen.", quote: "Gute Arbeit wächst durch die richtigen Partnerschaften.", quoteBy: "12YIL GROUP", contact: "Lassen Sie uns zusammenarbeiten", contactLabel: "KONTAKT", rosterLabel: "REFERENZEN", backToTop: "NACH OBEN", altLabel: "Alternative", description: "12YIL Group — Transport, Import und Export, Web und Digital, Investitionen, Immobilien, Bau und Lebensmittelindustrie.", email: "info@12yilgroup.com", fields: [['Transport · Import · Export','Grenzenlose Logistik und verlässliche Handelsströme.'],['Web · Digital','Wir verwandeln digitale Geschwindigkeit in zukunftsorientierte Marken.'],['Investitionen','Langfristiges Denken und wertschöpfende Investments.'],['Immobilien','Beständige Werte aus Standort, Struktur und Potenzial.'],['Bau','Wir machen aus Ideen solide Fundamente und lebendige Räume.'],['Lebensmittelindustrie','Nachhaltiges Wachstum von Produktion bis Versorgung.']]
  },
  en: {
hero: "Together, growing worlds.", discover: "Explore the group", profile: "Company profile", profileText: "12YIL Group brings companies and partnerships from different fields together around one shared vision.", profileButton: "Learn more", roster: "Our references", rosterText: "Since day one, we have built reliable partnerships and relationships that grow together.", quote: "Good work grows through the right partnerships.", quoteBy: "12YIL GROUP", contact: "Let’s work together", contactLabel: "CONTACT", rosterLabel: "REFERENCES", backToTop: "BACK TO TOP", altLabel: "Alternative", description: "12YIL Group — Transport, import and export, web and digital, investment, real estate, construction and food industry.", email: "info@12yilgroup.com", fields: [['Transport · Import · Export','Cross-border logistics and reliable trade flows.'],['Web · Digital','Turning digital speed into future-facing brands.'],['Investment','Long-term thinking and value-creating investments.'],['Real estate','Lasting value from location, structure and potential.'],['Construction','Turning ideas into solid foundations and living spaces.'],['Food industry','Sustainable growth from production to supply.']]
  }
};
const fieldShots = ["/img/fields/field-logistics.jpg", "/img/fields/field-digital-web.jpg", "/img/fields/field-investment.jpg", "/img/fields/field-estate.jpg", "/img/fields/field-construction.jpg", "/img/fields/field-food.jpg"];
const altLoops = { 0: "/img/shiploop.mp4", 1: "/img/webloop.mp4", 2: "/img/investloop.mp4", 3: "/img/estateloop.mp4", 4: "/img/constructionloop.mp4", 5: "/img/foodloop.mp4" };
const rosterShots = ["/img/placeholders/roster-logistics.jpg", "/img/placeholders/roster-digital.jpg", "/img/placeholders/roster-ventures.jpg"];
const rosterNames = {
  tr: ["12YIL Lojistik", "12YIL Digital", "12YIL Ventures"],
  de: ["12YIL Logistik", "12YIL Digital", "12YIL Ventures"],
  en: ["12YIL Logistics", "12YIL Digital", "12YIL Ventures"],
};

const activityGlows = [
  ["horizon", "232,112,32"],
  ["halo", "52,108,255"],
  ["aurora", "52,210,106"],
  ["ember", "0,124,140"],
  ["spot", "246,190,18"],
  ["veil", "146,92,255"],
];

export default function App() {
  useScrollReveal();
  const [language, setLanguage] = useState(() => (typeof window !== "undefined" ? localStorage.getItem("12yil-language") || "tr" : "tr"));
  const t = data[language];
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("12yil-language", language);
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.title = `12YIL Group | ${t.hero}`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
    }
  }, [language, t.hero, t.description]);

  return (
    <div className="group-site">
      <main>
        <section className="landing" id="top">
          <video className="landing-art" src="/img/karloop.mp4" autoPlay muted loop playsInline />
          <div className="landing-shade" />
          <div className="landing-grain" />
          <div className="landing-top">
            <span className="landing-mark">12YIL</span>
            <span className="hero-languages">
              {['tr', 'de', 'en'].map((code) => (
                <button key={code} type="button" className={language === code ? "active" : ""} onClick={() => setLanguage(code)}>
                  {code.toUpperCase()}
                </button>
              ))}
            </span>
          </div>
          <div className="landing-stage">
            <h1 className="cine-title">
              <span className="cine-line">12YIL</span>
              <span className="cine-row">
                <span className="cine-rule" aria-hidden="true" />
                <span className="cine-group">Group</span>
                <span className="cine-rule" aria-hidden="true" />
              </span>
            </h1>
            <p className="landing-line">{t.hero}</p>
            <a href="#profile" className="landing-scroll">
              {t.discover}
              <ArrowDown size={16} />
            </a>
          </div>
        </section>

        <section className="band profile-block" id="profile">
          <figure className="photo photo-profile">
            <video src="/img/nanoloop.mp4" autoPlay muted loop playsInline />
          </figure>
          <div className="profile-copy">
            <p className="eyebrow">12YIL GROUP</p>
            <h2>{t.profile}</h2>
            <p>{t.profileText}</p>
            <a className="silver-button" href="#services">
              {t.profileButton}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {t.fields.map(([title, text], i) => (
          <section className={i % 2 ? "activity activity-flip" : "activity"} id={i === 0 ? "services" : undefined} key={title}>
            <figure className="activity-photo">
              <img src={fieldShots[i]} alt="" />
            </figure>
            <div className="activity-copy" style={{ "--tone": activityGlows[i][1] }}>
              <span className={`activity-glow glow-${activityGlows[i][0]}`} aria-hidden="true" />
              <h2>
                {title.split(" · ").map((part, n, all) => (
                  <span key={part}>
                    {part}
                    {n < all.length - 1 ? <i aria-hidden="true"> · </i> : null}
                  </span>
                ))}
              </h2>
              <p>{text}</p>
            </div>
          </section>
        ))}

        <section className="band roster-block" id="references">
          <div className="roster-heading">
            <p className="eyebrow">{t.rosterLabel}</p>
            <h2>{t.roster}</h2>
            <p>{t.rosterText}</p>
          </div>
          <div className="roster-grid">
            {rosterShots.map((src, i) => (
              <article className="roster-card" key={src}>
                <figure className="photo">
                  <img src={src} alt="" />
                </figure>
                <strong>{rosterNames[language][i]}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-block">
          <p className="quote-mark">“</p>
          <blockquote>{t.quote}</blockquote>
          <cite>{t.quoteBy}</cite>
        </section>

        <footer className="group-footer">
          <div>
            <p className="eyebrow">{t.contactLabel}</p>
            <h2>{t.contact}</h2>
          </div>
          <a href={`mailto:${t.email}`} className="footer-contact">
            {t.email}
            <ArrowUpRight size={22} />
          </a>
          <div className="footer-bottom">
            <span>© 12YIL GROUP</span>
            <a href="#top">
              {t.backToTop} <ArrowUpRight size={15} />
            </a>
          </div>
        </footer>

        <div className="activity-alt" id="activity-alt">
          <p className="activity-alt-label">{t.altLabel}</p>
          {t.fields.map(([title, text], i) => (
            <section className={i % 2 ? "activity activity-flip" : "activity"} key={`alt-${title}`}>
              <figure className="activity-photo">
                {altLoops[i] ? (
                  <video src={altLoops[i]} autoPlay muted loop playsInline />
                ) : (
                  <img src={fieldShots[i]} alt="" />
                )}
              </figure>
              <div className="activity-copy" style={{ "--tone": activityGlows[i][1] }}>
                <span className={`activity-glow glow-${activityGlows[i][0]}`} aria-hidden="true" />
                <h2>
                  {title.split(" · ").map((part, n, all) => (
                    <span key={part}>
                      {part}
                      {n < all.length - 1 ? <i aria-hidden="true"> · </i> : null}
                    </span>
                  ))}
                </h2>
                <p>{text}</p>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
