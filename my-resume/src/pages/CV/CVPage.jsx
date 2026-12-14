import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import useCameraTheme from "../../hooks/useCameraTheme";
import useLanguage from "../../hooks/useLanguage";
import LangToggle from "../../components/LangToggle";

/* ----------------------------------------------------------------------------
   CV content. Every count on the page (EXP badges, the footer total) is
   derived from this array — nothing about the numbers is hardcoded, so adding
   or removing an entry keeps the whole strip honest.

   Shape: { title, span, entries: [{ title, sub, when, tag, bullets: [] }] }
---------------------------------------------------------------------------- */
const SECTIONS = [
  {
    title: "Skills",
    span: "",
    entries: [
      {
        sub: "Python · Java · JavaScript/TypeScript · Kotlin",
        when: "",
        tag: "CODE",
        bullets: [],
      },
      {
        sub: "HTML · CSS · Tailwind CSS · React · Next.js",
        when: "",
        tag: "WEB",
        bullets: [],
      },
      {
        sub: "VS Code · Android Studio · Thonny · Figma · Canva",
        when: "",
        tag: "TOOLS",
        bullets: [],
      },
      {
        sub: "Norwegian · English · Filipino (Tagalog)",
        when: "",
        tag: "LANGUAGES",
        bullets: [],
      },
    ],
  },
  {
    title: "Projects",
    span: "2021 — 2026",
    entries: [
      {
        title: "Edutopia",
        sub: "React · JavaScript · DHIS2 · Figma · Claude",
        when: "2026",
        tag: "IN5320",
        bullets: [
          "Developed a DHIS2 web app for school inspectors in a group project (IN5320). Inspectors can run inspections, count school resources and request resources from nearby schools. I worked on coding, design and user testing, and I led the code refactoring.",
        ],
      },
      {
        title: "SolMate",
        sub: "Kotlin · Jetpack Compose · Android Studio · Figma",
        when: "2025",
        tag: "IN2000",
        bullets: [
          "Developed an Android app in a group project (IN2000) that estimates power production from solar panels. Conducted user interviews and tests, and worked agile with Kanban/Scrum.",
        ],
      },
      {
        title: "Alliananaz Website",
        sub: "React · JavaScript · HTML · Tailwind CSS · Claude Design · Claude Code",
        when: "2025",
        tag: "PERSONAL",
        bullets: [
          "Designed and developed a portfolio and CV website as a personal project, with a camera/photography theme throughout. Published on GitHub.",
        ],
      },
      {
        title: "Milk Carton",
        sub: "Arduino Uno · C++ · Tinkercad · Figma",
        when: "2024",
        tag: "IN1060",
        bullets: [
          "Designed and developed a tangible prototype as a team for IN1060 (theme “On/Off”). The artefact alerts users to low or empty levels of different types of milk via lit icons, with sensor-based weight measurement and reset functions.",
        ],
      },
      {
        title: "Dino Game",
        sub: "Python · Pygame",
        when: "2022",
        tag: "IT2",
        bullets: [
          "Game inspired by Google's dinosaur game, made as an assignment in IT2 and programmed in Thonny.",
        ],
      },
      {
        title: "X-Hotel Website",
        sub: "HTML · CSS",
        when: "2021",
        tag: "IT1",
        bullets: [
          "Website developed as an assignment in IT1, coded in Visual Studio Code with HTML and CSS.",
        ],
      },
    ],
  },
  {
    title: "Work Experience",
    span: "2023 — NOW",
    entries: [
      {
        title: "Teaching Assistant / Grader",
        sub: "University of Oslo",
        when: "Aug 2026 – Nov 2026",
        tag: "OSLO",
        bullets: [
          "Taught seminar groups in IN1020 – Introduction to Computer Technology.",
          "Explained course material from the lectures and helped with mandatory assignments.",
          "Graded student submissions and gave constructive feedback.",
        ],
      },
      {
        title: "Teaching Assistant / Grader",
        sub: "University of Oslo",
        when: "Jan 2026 – May 2026",
        tag: "OSLO",
        bullets: [
          "Taught seminar groups in IN2000 – Software Engineering.",
          "Supervised 8–10 project teams throughout the semester.",
          "Graded student submissions and gave constructive feedback.",
        ],
      },
      {
        title: "Waiter (part-time)",
        sub: "Sabi Sushi — Fornebu and Storo",
        when: "Aug 2023 – Present",
        tag: "FORNEBU · STORO",
        bullets: [
          "Takes orders, serves, and handles payments and cash reconciliation with a focus on good customer service.",
        ],
      },
    ],
  },
  {
    title: "Education",
    span: "2023 — 2028",
    entries: [
      {
        title: "Master's in Digitalisation in the Health Sector: Informatics",
        sub: "University of Oslo",
        when: "Aug 2026 – Jun 2028",
        tag: "MASTER'S",
        bullets: [],
      },
      {
        title: "Bachelor's in Informatics: Design, Use and Interaction",
        sub: "University of Oslo",
        when: "Aug 2023 – Jun 2026",
        tag: "BACHELOR'S",
        bullets: [
          "Interdisciplinary programme at the intersection of design, programming and user-oriented development.",
        ],
      },
    ],
  },
  {
    title: "Positions & Volunteering",
    span: "2025 — NOW",
    entries: [
      {
        title: "Shift Lead / Coffee Master",
        sub: "CYB – Cybernetisk Selskab",
        when: "Aug 2026 – Present",
        tag: "OSLO",
        bullets: [
          "Volunteer member of the café group – weekly operations, coffee making and training new volunteers.",
        ],
      },
      {
        title: "Board Member",
        sub: "VIFI – Volleyball Club at the Department of Informatics",
        when: "Feb 2026 – Present",
        tag: "OSLO",
        bullets: [
          "Helps organise practices, tournaments and social events.",
        ],
      },
      {
        title: "Volunteer",
        sub: "JavaZone 2025 – logistics and attendee services (Overflow)",
        when: "Sep 2025",
        tag: "LILLESTRØM",
        bullets: [],
      },
      {
        title: "Volunteer",
        sub: "Jentedagen 2025 – guided tours and information for participants",
        when: "Aug 2025",
        tag: "OSLO",
        bullets: [],
      },
    ],
  },
];

/* The same CV in Norwegian. Keep it in step with SECTIONS above: same
   sections, same entries, same order. */
const SECTIONS_NO = [
  {
    title: "Ferdigheter",
    span: "",
    entries: [
      { sub: "Python · Java · JavaScript/TypeScript · Kotlin", when: "", tag: "KODE", bullets: [] },
      { sub: "HTML · CSS · Tailwind CSS · React · Next.js", when: "", tag: "WEB", bullets: [] },
      { sub: "VS Code · Android Studio · Thonny · Figma · Canva", when: "", tag: "VERKTØY", bullets: [] },
      { sub: "Norsk · Engelsk · Filippinsk (tagalog)", when: "", tag: "SPRÅK", bullets: [] },
    ],
  },
  {
    title: "Prosjekter",
    span: "2021 — 2026",
    entries: [
      {
        title: "Edutopia",
        sub: "React · JavaScript · DHIS2 · Figma · Claude",
        when: "2026",
        tag: "IN5320",
        bullets: [
          "Utviklet en DHIS2-webapp i et gruppeprosjekt (IN5320) for skoleinspektører, med inspeksjoner, ressurstelling og forespørsler om ressurser mellom skoler. Bidro innen koding, design og brukertester, og ledet refaktoreringen av koden.",
        ],
      },
      {
        title: "SolMate",
        sub: "Kotlin · Jetpack Compose · Android Studio · Figma",
        when: "2025",
        tag: "IN2000",
        bullets: [
          "Utviklet en Android-app i et gruppeprosjekt (IN2000) som anslår strømproduksjon fra solcellepaneler. Gjennomførte brukerintervjuer og -tester, og jobbet smidig med Kanban/Scrum.",
        ],
      },
      {
        title: "Alliananaz-nettside",
        sub: "React · JavaScript · HTML · Tailwind CSS · Claude Design · Claude Code",
        when: "2025",
        tag: "PERSONLIG",
        bullets: [
          "Designet og utviklet en portefølje- og CV-nettside som et personlig prosjekt, med kamera og fotografi som gjennomgående tema. Publisert på GitHub.",
        ],
      },
      {
        title: "Melkekartong",
        sub: "Arduino Uno · C++ · Tinkercad · Figma",
        when: "2024",
        tag: "IN1060",
        bullets: [
          "Designet og utviklet en fysisk prototype i team for IN1060 (tema «Av/På»). Artefaktet varsler brukerne om lavt eller tomt nivå av ulike melketyper via opplyste ikoner, med sensorbasert vektmåling og tilbakestillingsfunksjoner.",
        ],
      },
      {
        title: "Dino-spill",
        sub: "Python · Pygame",
        when: "2022",
        tag: "IT2",
        bullets: [
          "Spill inspirert av Googles dinosaurspill, laget som en oppgave i IT2 og programmert i Thonny.",
        ],
      },
      {
        title: "X-Hotel-nettside",
        sub: "HTML · CSS",
        when: "2021",
        tag: "IT1",
        bullets: [
          "Nettside utviklet som en oppgave i IT1, kodet i Visual Studio Code med HTML og CSS.",
        ],
      },
    ],
  },
  {
    title: "Arbeidserfaring",
    span: "2023 — NÅ",
    entries: [
      {
        title: "Gruppelærer / retter",
        sub: "Universitetet i Oslo",
        when: "aug. 2026 – nov. 2026",
        tag: "OSLO",
        bullets: [
          "Underviste seminargrupper i IN1020 – Introduksjon til datateknologi.",
          "Forklarte pensum fra forelesningene og hjalp med obligatoriske oppgaver.",
          "Rettet studentenes innleveringer og ga konstruktive tilbakemeldinger.",
        ],
      },
      {
        title: "Gruppelærer / retter",
        sub: "Universitetet i Oslo",
        when: "jan. 2026 – mai 2026",
        tag: "OSLO",
        bullets: [
          "Underviste seminargrupper i IN2000 – Software Engineering med prosjektarbeid.",
          "Veiledet 8–10 prosjektteam gjennom semesteret.",
          "Rettet studentenes innleveringer og ga konstruktive tilbakemeldinger.",
        ],
      },
      {
        title: "Servitør (deltid)",
        sub: "Sabi Sushi — Fornebu og Storo",
        when: "aug. 2023 – nå",
        tag: "FORNEBU · STORO",
        bullets: [
          "Tar imot bestillinger, serverer og håndterer betaling og kasseoppgjør, med fokus på god kundeservice.",
        ],
      },
    ],
  },
  {
    title: "Utdanning",
    span: "2023 — 2028",
    entries: [
      {
        title: "Master i digitalisering i helsesektoren: informatikk",
        sub: "Universitetet i Oslo",
        when: "aug. 2026 – juni 2028",
        tag: "MASTER",
        bullets: [],
      },
      {
        title: "Bachelor i informatikk: design, bruk, interaksjon",
        sub: "Universitetet i Oslo",
        when: "aug. 2023 – juni 2026",
        tag: "BACHELOR",
        bullets: [
          "Tverrfaglig studieprogram i skjæringspunktet mellom design, programmering og brukerorientert utvikling.",
        ],
      },
    ],
  },
  {
    title: "Verv og frivillighet",
    span: "2025 — NÅ",
    entries: [
      {
        title: "Skiftleder / Kaffemester",
        sub: "CYB – Cybernetisk Selskab",
        when: "aug. 2026 – nå",
        tag: "OSLO",
        bullets: [
          "Foreningsintern i kafégruppen – ukentlig drift, kaffetilberedning og opplæring.",
        ],
      },
      {
        title: "Styremedlem",
        sub: "VIFI – Volleyballforening ved Institutt for informatikk",
        when: "feb. 2026 – nå",
        tag: "OSLO",
        bullets: [
          "Hjelper med å organisere treninger, turneringer og sosiale arrangementer.",
        ],
      },
      {
        title: "Frivillig",
        sub: "JavaZone 2025 – logistikk og deltakerservice (Overflow)",
        when: "sep. 2025",
        tag: "LILLESTRØM",
        bullets: [],
      },
      {
        title: "Frivillig",
        sub: "Jentedagen 2025 – omvisninger og informasjon til deltakerne",
        when: "aug. 2025",
        tag: "OSLO",
        bullets: [],
      },
    ],
  },
];

/* Interface text for each language. */
const UI = {
  en: {
    home: "◀ HOME",
    projects: "PROJECTS",
    fullRoll: "FULL ROLL",
    light: "☀ LIGHT",
    dark: "☾ DARK",
    toTheme: (dark) => `Switch to ${dark ? "light" : "dark"} mode`,
    exp: (n) => `${n} EXP`,
    edgeFull: (n) => `FULL ROLL · ${n} EXP`,
    edgeOpen: (open, all) => `${open}/${all} FRAMES OPEN`,
    references: "References available upon request",
  },
  no: {
    home: "◀ HJEM",
    projects: "PROSJEKTER",
    fullRoll: "HELE RULLEN",
    light: "☀ LYS",
    dark: "☾ MØRK",
    toTheme: (dark) => `Bytt til ${dark ? "lys" : "mørk"} modus`,
    exp: (n) => `${n} BILDER`,
    edgeFull: (n) => `HELE RULLEN · ${n} BILDER`,
    edgeOpen: (open, all) => `${open}/${all} BILDER ÅPNE`,
    references: "Referanser oppgis på forespørsel",
  },
};

/* Contact line — each item stays together as one non-breaking chip. A label
   is a string, or { en, no } when it differs by language. */
const CONTACT = [
  { label: { en: "14 May 2004", no: "14. mai 2004" } },
  { label: "+47 46537422", href: "tel:+4746537422" },
  { label: "alliana.nazareno@gmail.com", href: "mailto:alliana.nazareno@gmail.com" },
  { label: "GitHub", href: "https://github.com/alliananaz", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alliana-shari-nazareno-765276329",
    external: true,
  },
];

/* The three header controls. Roomier padding on touch-sized screens so each
   one clears the ~44px tap target, tightening to the original chrome from sm
   up where there is a pointer. */
const CTRL =
  "border px-3 py-2 text-[11px] tracking-[.18em] transition-colors " +
  "hover:border-amber/70 hover:text-amber-deep sm:px-2.5 sm:py-[5px]";

/* A run of film sprocket holes. */
function Sprockets({ className = "" }) {
  return (
    <div className={`flex justify-between ${className}`} aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} className="h-[7px] w-2.5 rounded-[1.5px] bg-sprocket" />
      ))}
    </div>
  );
}

export default function CVPage() {
  // Track which sections are collapsed, by position, so the state survives a
  // language switch. Empty set = the whole roll is open.
  const [collapsed, setCollapsed] = useState(() => new Set());

  // Site-wide light/dark choice, shared with the home and Projects pages.
  const [dark, toggleTheme] = useCameraTheme();
  // Site-wide language choice (Norwegian by default), shared the same way.
  const [lang, toggleLang] = useLanguage();
  const t = UI[lang];
  const SECTIONS_L = lang === "no" ? SECTIONS_NO : SECTIONS;

  const sectionCount = SECTIONS.length;
  const total = SECTIONS.reduce((n, s) => n + s.entries.length, 0);
  const allOpen = collapsed.size === 0;
  const openCount = sectionCount - collapsed.size;

  const toggle = useCallback((index) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  }, []);

  const reopenAll = useCallback(() => setCollapsed(new Set()), []);

  // Escape reopens the whole roll.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") reopenAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reopenAll]);

  const edgeCode = allOpen ? t.edgeFull(total) : t.edgeOpen(openCount, sectionCount);

  return (
    <div
      className={
        (dark ? "theme-dark " : "") +
        "flex min-h-dvh justify-center bg-light-table px-4 pt-10 pb-12 font-mono text-ink " +
        "sm:px-6 sm:pt-20 sm:pb-18 lg:pt-28"
      }
    >
      <div className="flex w-[940px] max-w-full flex-col gap-[18px]">
        {/* ---------------- Header ---------------- */}
        <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="text-[10px] tracking-[.22em] text-chrome">
            CV 2026
            </span>
            <h1 className="text-2xl leading-tight tracking-[.05em] uppercase sm:text-3xl sm:leading-none">
              Alliana Shari Nazareno
            </h1>
            {/* Each contact item is a self-contained, non-breaking chip that
                carries its own trailing separator, so the row reflows cleanly
                at any width and no `·` ever dangles at a line edge. */}
            <div className="flex flex-wrap items-center text-[12px] tracking-[.06em] text-chrome-dark sm:text-[13px] sm:tracking-[.1em]">
              {CONTACT.map((item, i) => {
                const last = i === CONTACT.length - 1;
                const label = typeof item.label === "string" ? item.label : item.label[lang];
                const inner = item.href ? (
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="text-amber-text hover:text-amber"
                  >
                    {label}
                  </a>
                ) : (
                  label
                );
                return (
                  <span key={i} className="whitespace-nowrap">
                    {inner}
                    {!last && <Dot />}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Link to="/" className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}>
              {t.home}
            </Link>
            <Link to="/projects" className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}>
              {t.projects}
            </Link>
            <button
              type="button"
              onClick={reopenAll}
              className={
                CTRL +
                (allOpen
                  ? " border-amber/70 bg-amber/15 text-amber-deep"
                  : " border-ink/25 bg-paper/60 text-chrome-dark")
              }
            >
              {t.fullRoll}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={dark}
              aria-label={t.toTheme(dark)}
              className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}
            >
              {dark ? t.light : t.dark}
            </button>
            <LangToggle
              lang={lang}
              onToggle={toggleLang}
              className={`${CTRL} border-ink/25 bg-paper/60 text-chrome-dark`}
            />
          </div>
        </header>

        {/* ---------------- Sections ---------------- */}
        <div className="mt-8 flex flex-col gap-[22px]">
          {SECTIONS_L.map((section, sIndex) => {
            const isOpen = !collapsed.has(sIndex);
            const frame = String(sIndex + 1).padStart(2, "0");
            const panelId = `frame-${frame}`;

            return (
              <section
                key={sIndex}
                className={`flex flex-col ${isOpen ? "gap-3.5" : "gap-0"}`}
              >
                {/* --- Filmstrip divider --- */}
                <button
                  type="button"
                  onClick={() => toggle(sIndex)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="block w-full bg-film py-[7px] text-left shadow-strip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                >
                  <Sprockets className="px-[9px] pb-1" />

                  <div className="flex items-stretch gap-[3px] px-1.5">
                    {/* Lit frame. It may shrink and let a long section title
                        wrap onto a second line rather than push the EXP counter
                        off the end of the strip on a narrow screen. */}
                    <div
                      className={
                        "flex min-w-0 items-baseline gap-2 bg-sprocket px-2.5 py-[9px] -outline-offset-1 sm:gap-3 sm:px-3.5 " +
                        (isOpen
                          ? "outline outline-2 outline-amber"
                          : "outline outline-1 outline-sprocket/20")
                      }
                    >
                      {/* On-sprocket text keeps fixed dark tones — the lit frame
                          stays light in both modes, so these must not follow the
                          ink tokens that invert for dark mode. */}
                      <span
                        className={
                          "shrink-0 text-[10px] tracking-[.14em] " +
                          (isOpen ? "text-[#8a6a1f]" : "text-[#8a8a7c]")
                        }
                      >
                        {frame}
                      </span>
                      {/* `break-words` is the floor: below ~360px a single long
                          word like EXPERIENCE is wider than the frame, and
                          without it the tail spills out over the dark filler
                          strip and becomes unreadable. */}
                      <span className="min-w-0 break-words text-[13px] tracking-[.06em] text-[#2e2f27] uppercase max-[359px]:text-[11px] sm:text-[16px] sm:tracking-[.08em]">
                        {section.title}
                      </span>
                    </div>

                    {/* Filler strip. `grow shrink-0 basis-auto` — not flex-1 —
                        so it always reserves room for the EXP counter and the
                        long titles wrap inside the lit frame instead of the
                        counter being squeezed out on top of them at 320px. */}
                    <div className="flex shrink-0 grow basis-auto items-center justify-end bg-sprocket/5 px-2 text-[10px] tracking-[.16em] text-edge sm:px-3.5">
                      <span className="flex shrink-0 items-center gap-2.5">
                        <span>{t.exp(section.entries.length)}</span>
                        <span
                          className={
                            "inline-block text-amber transition-transform duration-300 " +
                            (isOpen ? "" : "-rotate-90")
                          }
                          aria-hidden="true"
                        >
                          ▾
                        </span>
                      </span>
                    </div>
                  </div>

                  <Sprockets className="px-[9px] pt-1" />
                </button>

                {/* --- Reveal wrapper (animates height + opacity) --- */}
                <div
                  id={panelId}
                  className={
                    "grid transition-[grid-template-rows,opacity] duration-[380ms] ease-reveal " +
                    (isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0")
                  }
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-col gap-[18px] border border-ink/15 bg-paper p-[14px] shadow-card sm:p-[18px_20px]">
                      {section.entries.map((entry, eIndex) => (
                        <article
                          key={eIndex}
                          className="grid grid-cols-[152px_1fr] items-start gap-4 max-sm:grid-cols-1 max-sm:gap-1.5"
                        >
                          {/* Left rail — a stacked column beside the body, but a
                              single date/tag line above it on a narrow screen. */}
                          <div className="flex flex-col gap-[3px] pt-0.5 max-sm:flex-row max-sm:flex-wrap max-sm:items-baseline max-sm:gap-x-2.5 max-sm:pt-0">
                            {entry.when && (
                              <span className="text-[11px] tracking-[.1em] text-amber-text">
                                {entry.when}
                              </span>
                            )}
                            {entry.tag && (
                              <span className="text-[10px] tracking-[.08em] text-ink-dim">
                                {entry.tag}
                              </span>
                            )}
                          </div>

                          {/* Body */}
                          <div className="flex flex-col gap-1.5 border-l border-ink/15 pl-4 max-sm:border-l-0 max-sm:pl-0">
                            {entry.title && (
                              <h3 className="text-[15px] leading-snug tracking-[.03em]">
                                {entry.title}
                              </h3>
                            )}
                            {entry.sub && (
                              <p
                                className={
                                  "text-[12px] tracking-[.04em] " +
                                  // Title-less entries (e.g. Skills) lead with
                                  // the sub, so give it the title's ink color.
                                  (entry.title ? "text-ink-mute" : "text-ink")
                                }
                              >
                                {entry.sub}
                              </p>
                            )}
                            {entry.bullets.map((bullet, bIndex) => (
                              <p
                                key={bIndex}
                                className="flex gap-2 text-[13px] leading-relaxed text-ink-body"
                              >
                                <span className="text-amber-dot">·</span>
                                <span className="text-pretty">{bullet}</span>
                              </p>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* ---------------- Footer ---------------- */}
        <footer className="flex flex-col gap-1 text-[11px] tracking-[.16em] text-chrome-light sm:flex-row sm:justify-between sm:gap-4 sm:text-[12px] sm:tracking-[.22em]">
          <span>DSC-AN14 · {edgeCode}</span>
          <span>{t.references}</span>
        </footer>
      </div>
    </div>
  );
}

/* Center dot used to join the contact line. */
function Dot() {
  return (
    <span aria-hidden="true" className="mx-1.5 text-edge">
      ·
    </span>
  );
}
