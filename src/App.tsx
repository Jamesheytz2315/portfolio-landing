import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Portrait from "./Portrait";
import Smoke from "./Smoke";
import {
  aboutFacts,
  aboutLead,
  certifications,
  diploma,
  interests,
  ojtCertificate,
  ojtGroups,
  ojtStack,
  profile,
  skillNotes,
  skillUse,
  skills,
  thesis,
  thesisStack,
  type Certificate,
} from "./content";
import { CountUp, ExternalLink, Title } from "./ui";
import { ClientWork, SoloDemos } from "./Work";

/* Each id matches a section; sections marked data-nav count towards that link. */
const navLinks = [
  ["projects", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["about", "About"],
  ["contact", "Contact"],
];

/* The nav link for the section crossing 40% of the viewport, and whether the page has scrolled off the top. */
function useScrollState() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const targets = [...document.querySelectorAll<HTMLElement>("[data-nav]")];
    // Two sections share the line at a boundary, so keep track of both: scrolling back up must return to the first one.
    const onLine = new Set<Element>();
    const sections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onLine.add(entry.target);
          else onLine.delete(entry.target);
        }
        const current = targets.findLast((el) => onLine.has(el));
        if (current) setActive(current.dataset.nav ?? "");
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    targets.forEach((el) => sections.observe(el));
    const start = new IntersectionObserver(([entry]) => setScrolled(!entry?.isIntersecting));
    if (top.current) start.observe(top.current);
    return () => {
      sections.disconnect();
      start.disconnect();
    };
  }, []);

  return { active, scrolled, top };
}

/* Reveals each [data-reveal] element once as it scrolls into view (styles in index.css, off under reduced motion). */
function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const show = (element: Element) => element.setAttribute("data-in", "");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(show);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal anything already scrolled past, so a jump down the page never leaves gaps above.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          show(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Header({ active, scrolled }: { active: string; scrolled: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <div className="relative flex items-center">
          <a className="name inline-flex min-h-11 items-center font-semibold" href="#top">
            {profile.shortName}
          </a>
          <span className="place pointer-events-none absolute left-0 whitespace-nowrap">{profile.location}</span>
        </div>
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex gap-6 lg:gap-9">
            {navLinks.map(([id, label]) => (
              <li key={id}>
                <a aria-current={active === id ? "true" : undefined} className="nav-link" href={`#${id}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button aria-haspopup="dialog" className="-mr-3 min-h-11 px-3 font-medium md:hidden" onClick={() => menu.current?.showModal()} type="button">
          Menu
        </button>
      </div>

      <dialog aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-night text-bone" ref={menu}>
        <div className="shell flex h-full flex-col overflow-y-auto pb-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <span className="font-semibold">{profile.shortName}</span>
            <button className="-mr-3 min-h-11 px-3 font-medium" onClick={() => menu.current?.close()} type="button">
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="my-auto py-6">
            <ul>
              {navLinks.map(([id, label]) => (
                <li key={id}>
                  <a
                    aria-current={active === id ? "true" : undefined}
                    className="block py-2 text-[clamp(2.25rem,11vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8"
                    href={`#${id}`}
                    onClick={() => menu.current?.close()}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="link self-start" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </dialog>
    </header>
  );
}

/* Stops the smoke and the head turning (WCAG 2.2.2). Hidden under reduced motion, where both are already still. */
function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      aria-label={paused ? "Play motion" : "Pause motion"}
      className="-ml-2 -mr-3 inline-flex size-11 items-center justify-center text-ash sm:mx-0 transition-colors hover:text-bone motion-reduce:hidden"
      onClick={onToggle}
      title={paused ? "Play motion" : "Pause motion"}
      type="button"
    >
      <svg aria-hidden="true" fill="currentColor" height="18" viewBox="0 0 18 18" width="18">
        {paused ? <path d="M5 2.5v13l10.5-6.5Z" /> : <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />}
      </svg>
    </button>
  );
}

type LightboxImage = { src: string; alt: string; width: number; height: number };

/* Button that opens an image full size in a native modal dialog (focus trap, Escape and focus return come from <dialog>). */
function Lightbox({
  image,
  title,
  caption,
  className,
  children,
}: {
  image: LightboxImage;
  title: string;
  caption: string;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button aria-haspopup="dialog" className={"group text-left " + className} onClick={() => dialog.current?.showModal()} type="button">
        {children}
      </button>
      <dialog
        aria-labelledby={titleId}
        className={
          "m-auto max-h-[calc(100dvh-2rem)] max-w-none overflow-y-auto bg-coal p-4 text-bone sm:p-6 " +
          (image.width > image.height ? "w-[min(66rem,calc(100vw-2rem))]" : "w-[min(42rem,calc(100vw-2rem))]")
        }
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        ref={dialog}
      >
        <div className="flex items-start justify-between gap-6 pb-4">
          <div>
            <p className="font-semibold" id={titleId}>{title}</p>
            <p className="text-ash">{caption}</p>
          </div>
          <button className="-mr-3 -mt-2 min-h-11 shrink-0 px-3 font-medium underline underline-offset-4" onClick={() => dialog.current?.close()} type="button">
            Close
          </button>
        </div>
        <img alt={image.alt} className="block h-auto w-full" decoding="async" height={image.height} loading="lazy" src={image.src} width={image.width} />
      </dialog>
    </>
  );
}

function CertificateButton({ cert, className = "" }: { cert: Certificate; className?: string }) {
  return (
    <Lightbox caption={cert.caption} className={"block " + className} image={cert} title={cert.title}>
      <span className="frame">
        <span>
          <img alt="" decoding="async" height={cert.height} loading="lazy" src={cert.src} width={cert.width} />
        </span>
      </span>
      <span className="link mt-3">{cert.linkLabel}</span>
    </Lightbox>
  );
}

/*
 * The core stack in large type, everything else grouped below. Pick a project to fade unrelated skills, or a skill to see
 * where it was used. The answer has its own line, so the lists never jump. Below 64rem they are taller than the screen, so
 * it also sticks under the header.
 */
function SkillExplorer() {
  const [filter, setFilter] = useState("");
  const [picked, setPicked] = useState("");
  const usedIn = (skill: string) => skillUse.filter((p) => p.items.includes(skill)).map((p) => p.label);
  const active = skillUse.find((p) => p.label === filter);
  const [core, ...groups] = skills;

  const renderSkill = (item: string) => {
    const look = "skill" + (active && !active.items.includes(item) ? " is-dim" : "");
    return usedIn(item).length || skillNotes[item] ? (
      <button aria-pressed={picked === item} className={look} onClick={() => setPicked(picked === item ? "" : item)} type="button">
        {item}
      </button>
    ) : (
      <span className={look}>{item}</span>
    );
  };

  return (
    <>
      <div aria-label="Show skills from" className="mt-8 flex flex-wrap gap-2" role="group">
        {["", ...skillUse.map((p) => p.label)].map((label) => (
          <button
            aria-pressed={filter === label}
            className="min-h-11 px-4 font-medium ring-1 ring-inset ring-[#55575c] transition-colors hover:ring-bone aria-pressed:bg-bone aria-pressed:text-night aria-pressed:ring-bone"
            key={label || "all"}
            onClick={() => setFilter(label)}
            type="button"
          >
            {label || "All skills"}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="skill-answer text-ash lg:mt-4" data-shown={picked ? "" : undefined}>
        {picked && (
          <>
            <span className="text-bone">{picked}</span> {skillNotes[picked] ?? "used in " + usedIn(picked).join(", ")}
          </>
        )}
      </p>
      <h3 className="sr-only">{core.label}</h3>
      <ul className="core-stack">
        {core.items.map((item, index) => (
          <li data-reveal="rise" key={item} style={{ "--i": index } as CSSProperties}>
            <span>{renderSkill(item)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-14 grid gap-x-6 gap-y-12 min-[340px]:grid-cols-2 md:mt-20 md:grid-cols-3 lg:grid-cols-5">
        {groups.map((group, index) => (
          <div data-reveal="" key={group.label} style={{ "--i": index } as CSSProperties}>
            <h3 className="border-b border-line pb-3 text-ash">{group.label}</h3>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item}>{renderSkill(item)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/* A paragraph whose words brighten in reading order as it scrolls up the screen. */
function FillText({ text, className }: { text: string; className: string }) {
  const words = text.split(" ");
  return (
    <p className={"fill-text " + className} style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span style={{ "--i": index } as CSSProperties}>{word}</span>{" "}
        </Fragment>
      ))}
    </p>
  );
}

export default function App() {
  const { active, scrolled, top } = useScrollState();
  const [paused, setPaused] = useState(false);
  const togglePaused = () => setPaused((p) => !p);
  useReveal();

  return (
    <div className="relative overflow-x-clip" id="top">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-30 focus:bg-bone focus:px-4 focus:py-2 focus:text-night" href="#main">
        Skip to content
      </a>
      <div aria-hidden="true" className="absolute top-0 h-12 w-px" ref={top} />
      <Header active={active} scrolled={scrolled} />

      <main className="focus:outline-none" id="main" tabIndex={-1}>
        <section aria-label="Introduction" className="hero" data-nav="">
          <Smoke light={[0.645, 0.3]} narrowLight={[0.5, 0.26]} paused={paused} />
          <Portrait name={profile.name} paused={paused} />
          <div aria-hidden="true" className="hero-shade" />
          <div className="hero-copy shell">
            <h1 className="hero-name">
              <span>James</span> <span>Garcia</span>
            </h1>
            <div className="hero-intro mt-6 lg:mt-0">
              <p className="max-w-[28ch] text-balance text-[clamp(1.375rem,2.35vw,2.25rem)] lg:max-w-[24ch] font-medium leading-[1.15] tracking-[-0.02em]">
                Full stack developer. Two live client websites and a construction ERP so far.
              </p>
              <p className="mt-4 max-w-[46ch] text-[#c3c4c8]">
                Laravel, Vue.js and MySQL. Computer Science graduate, open to new roles and projects.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mt-7 sm:gap-x-7 sm:gap-y-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-7">
                  {profile.resume && (
                    <ExternalLink className="button" href={profile.resume}>View resume</ExternalLink>
                  )}
                  <a className={profile.resume ? "link" : "button px-[1.125rem] sm:px-[1.625rem]"} href="#contact">Contact me</a>
                </div>
                <div className="flex items-center gap-x-4 sm:gap-x-7">
                  <ExternalLink href={profile.github}>GitHub</ExternalLink>
                  {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
                  <PauseButton onToggle={togglePaused} paused={paused} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <ClientWork />
        <SoloDemos />

        <section aria-labelledby="thesis-heading" className="thesis" data-nav="projects" id="thesis">
          <div className="shell py-24 md:py-36">
            <Title className="max-w-[23ch]" id="thesis-heading">{thesis.heading}</Title>
            <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6" data-reveal="">
                <p className="max-w-[60ch] text-ash">Undergraduate thesis: {thesis.title}.</p>
                <p className="mt-4 max-w-[60ch]">{thesis.body}</p>
                <p className="mt-4 max-w-[60ch]">{thesis.summary}</p>
                <p className="mt-4 max-w-[60ch] text-ash">Built with {thesisStack.join(", ")}.</p>
                {/* TODO: add GitHub or report link when available. */}
              </div>
              <p className="lg:col-span-6 lg:justify-self-end">
                <CountUp className="thesis-figure block" value={thesis.accuracy} />
                <span className="mt-4 block text-xl text-ash">test accuracy, with a macro AUC-ROC {thesis.auc}</span>
              </p>
            </div>
            <ul className="fan">
              {thesis.shots.map((shot) => (
                <li key={shot.label}>
                  <Lightbox caption={shot.caption} className="block w-full" image={shot.image} title={shot.label}>
                    <span className="tablet">
                      <img alt="" decoding="async" height={shot.image.height} loading="lazy" src={shot.image.src} width={shot.image.width} />
                    </span>
                    <span className="link mt-3">
                      {shot.label}
                      <span className="sr-only"> screenshot, opens full size</span>
                    </span>
                  </Lightbox>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="experience-heading" className="shell scroll-mt-16 pb-24 md:pb-36" data-nav="experience" id="experience">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:sticky lg:top-24 lg:col-span-6 lg:self-start">
              <Title id="experience-heading">300 hours on a Construction ERP</Title>
              <div data-reveal="">
                <p className="mt-5 text-xl">Full Stack Developer, OJT at <span className="whitespace-nowrap">ITECH-RAR</span> Solutions, Inc.</p>
                <p className="mt-1 text-ash">Mar 5 to Jun 22, 2026</p>
                <p className="mt-4 max-w-[52ch]">
                  Worked across the full stack of a Construction ERP system developed for a business client.
                </p>
                <p className="mt-3 max-w-[52ch] text-ash">Built with {ojtStack.join(", ")}.</p>
                <CertificateButton cert={ojtCertificate} className="mt-5 w-full max-w-[16rem]" />
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              {ojtGroups.map((group) => (
                <div className="mt-16 first:mt-0 md:mt-20" key={group.heading}>
                  <h3 className="subtitle" data-reveal="">{group.heading}</h3>
                  <dl className="mt-6">
                    {group.rows.map(([title, text]) => (
                      <div className="row py-6" data-reveal="line" key={title}>
                        <dt className="text-xl font-semibold leading-snug tracking-[-0.01em]">{title}</dt>
                        <dd className="mt-2 max-w-[62ch] text-ash">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="skills-heading" className="bg-coal" data-nav="skills" id="skills">
          <div className="shell py-24 md:py-32">
            <Title id="skills-heading">Technical skills</Title>
            <p className="mt-5 max-w-[60ch] text-ash" data-reveal="">Pick a project to see what it used, or a skill to see where I used it.</p>
            <SkillExplorer />
          </div>
        </section>

        <section aria-labelledby="education-heading" className="shell py-24 md:py-36" data-nav="education" id="education">
          <Title className="max-w-[20ch]" id="education-heading">Bachelor of Science in Computer Science</Title>
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8" data-reveal="">
            <CertificateButton cert={diploma} className="w-full self-start md:col-span-5" />
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <div className="flex items-center gap-4">
                <img alt="" className="size-16 rounded-full bg-bone p-1.5" decoding="async" height={154} loading="lazy" src="/images/usc-logo.webp" width={160} />
                <p>
                  <span className="block text-xl font-semibold">University of San Carlos</span>
                  <span className="text-ash">2023 to 2026</span>
                </p>
              </div>
              <dl className="mt-8">
                {[
                  ["GWA", "1.54 (1.0 is highest)"],
                  ["Honors", "Dean's Lister"],
                  ["Senior high school", "STEM, University of San Carlos, 2021 to 2023"],
                ].map(([term, value]) => (
                  <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6" key={term}>
                    <dt className="text-ash">{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="subtitle mt-14">Certifications</h3>
              <ul className="mt-5">
                {certifications.map((cert) => (
                  <li className="flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-2.5" key={cert.title}>
                    <span>
                      {cert.title} <span className="ml-2 text-ash">{cert.year}</span>
                    </span>
                    {cert.proof && (
                      <Lightbox caption={cert.proof.caption} className="link" image={cert.proof} title={cert.proof.title}>
                        {cert.proof.linkLabel}
                      </Lightbox>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="about-heading" className="shell scroll-mt-16 pb-24 md:pb-36" data-nav="about" id="about">
          <Title id="about-heading">About</Title>
          <FillText
            className="mt-8 text-[clamp(1.5rem,3.5vw,3.5rem)] font-medium leading-[1.22] tracking-[-0.025em] md:mt-12"
            text={aboutLead}
          />
          <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-8" data-reveal="">
            <dl className="grid grid-cols-1 content-start gap-6 min-[420px]:grid-cols-2 md:col-span-5 md:grid-cols-1 lg:grid-cols-2">
              {aboutFacts.map(([term, value]) => (
                <div key={term}>
                  <dt className="text-ash">{term}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <h3 className="subtitle">Beyond the screen</h3>
              <dl className="mt-5">
                {interests.map(([title, text]) => (
                  <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6" key={title}>
                    <dt className="font-semibold">{title}</dt>
                    <dd className="text-ash">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-heading" className="relative isolate flex min-h-[min(100svh,56rem)] flex-col overflow-hidden" data-nav="contact" id="contact">
          <Smoke light={[0.72, 0.42]} narrowLight={[0.6, 0.35]} paused={paused} />
          {/* Taller below 80rem, where the smoke rises right behind the email address. */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-night to-transparent xl:h-40" />
          <div className="shell relative flex grow flex-col justify-between gap-20 pb-8 pt-28 md:pt-36">
            <div>
              <h2 className="text-[clamp(4rem,15vw,14rem)] font-bold leading-[0.88] tracking-[-0.045em]" data-reveal="rise" id="contact-heading">
                <span>Say hello.</span>
              </h2>
              <a className="link mt-8 text-[clamp(1.125rem,2.4vw,2rem)]" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <footer className="flex flex-col gap-x-10 gap-y-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <p>
                {profile.location}
                <span className="block">Open to new roles and projects</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-7">
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
                {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
                {profile.resume && <ExternalLink href={profile.resume}>View resume (PDF)</ExternalLink>}
                <a className="link" href="#top">Back to top</a>
                <PauseButton onToggle={togglePaused} paused={paused} />
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
