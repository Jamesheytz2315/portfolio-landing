import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Portrait from "./Portrait";
import Smoke from "./Smoke";
import {
  aboutFacts,
  certifications,
  diploma,
  interests,
  ojtCertificate,
  ojtGroups,
  ojtStack,
  ongoingIntro,
  ongoingProjects,
  profile,
  skillUse,
  skills,
  thesis,
  thesisStack,
  webProjects,
  webProjectsIntro,
  webStack,
  type Certificate,
  type WebProject,
} from "./content";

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
    const sections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.nav ?? "";
          if (entry.isIntersecting) setActive(id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("[data-nav]").forEach((el) => sections.observe(el));
    const start = new IntersectionObserver(([entry]) => setScrolled(!entry?.isIntersecting));
    if (top.current) start.observe(top.current);
    return () => {
      sections.disconnect();
      start.disconnect();
    };
  }, []);

  return { active, scrolled, top };
}

function ExternalLink({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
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

/* Stops the smoke (WCAG 2.2.2). Hidden under reduced motion, where the smoke is already still. */
function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      aria-label={paused ? "Play background motion" : "Pause background motion"}
      className="inline-flex size-11 items-center justify-center text-ash transition-colors hover:text-bone motion-reduce:hidden"
      onClick={onToggle}
      title={paused ? "Play background motion" : "Pause background motion"}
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
      <span className="shot">
        <img alt="" decoding="async" height={cert.height} loading="lazy" src={cert.src} width={cert.width} />
      </span>
      <span className="link mt-1">{cert.linkLabel}</span>
    </Lightbox>
  );
}

function Shot({ image, sizes = "" }: { image: WebProject["images"][number]; sizes?: string }) {
  return (
    <span className={"shot shot-ease " + sizes}>
      <img alt={image.alt} className="aspect-[16/10] object-cover object-top" decoding="async" height={750} loading="lazy" src={image.src} width={1200} />
    </span>
  );
}

function ProjectText({ site }: { site: WebProject }) {
  return (
    <>
      <h3 className="subtitle">{site.title}</h3>
      <p className="mt-2 text-ash">
        {site.place}
        {site.status && <span className="block text-bone">{site.status}</span>}
      </p>
      <p className="mt-5 max-w-[60ch]">{site.summary}</p>
      {site.features && <p className="mt-4 max-w-[60ch] text-ash">Features: {site.features.join(", ")}.</p>}
      {site.stack && <p className="mt-4 max-w-[60ch] text-ash">Built with {site.stack.join(", ")}.</p>}
      <p className="mt-4">
        <ExternalLink href={site.url}>{site.linkLabel ?? "Visit site"}</ExternalLink>
      </p>
    </>
  );
}

/* Skills as large type. Pick a project to fade unrelated skills, or a skill to see where it was used. */
function SkillExplorer() {
  const [filter, setFilter] = useState("");
  const [picked, setPicked] = useState("");
  const usedIn = (skill: string) => skillUse.filter((p) => p.items.includes(skill)).map((p) => p.label);
  const active = skillUse.find((p) => p.label === filter);

  return (
    <>
      <div aria-label="Show skills from" className="mt-8 flex flex-wrap gap-x-2 gap-y-2" role="group">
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
      <div className="mt-12 md:mt-16">
        {skills.map((group) => (
          <div className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8 md:py-7" key={group.label}>
            <h3 className="text-ash md:col-span-3 md:pt-2.5">{group.label}</h3>
            <div className="md:col-span-9">
              <ul className="flex flex-wrap gap-x-7 md:gap-x-9">
                {group.items.map((item) => {
                  const look = "skill" + (active && !active.items.includes(item) ? " is-dim" : "");
                  return (
                    <li key={item}>
                      {usedIn(item).length ? (
                        <button aria-pressed={picked === item} className={look} onClick={() => setPicked(picked === item ? "" : item)} type="button">
                          {item}
                        </button>
                      ) : (
                        <span className={look + " inline-block"}>{item}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p aria-live="polite" className="text-ash">
                {group.items.includes(picked) && (
                  <span className="mt-2 block">
                    <span className="text-bone">{picked}</span> used in {usedIn(picked).join(", ")}
                  </span>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function App() {
  const { active, scrolled, top } = useScrollState();
  const [paused, setPaused] = useState(false);
  const togglePaused = () => setPaused((p) => !p);
  const [picklers, twc] = webProjects;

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
          <Portrait name={profile.name} />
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
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                {profile.resume && (
                  <a className="button" download href={profile.resume}>Download resume</a>
                )}
                <a className={profile.resume ? "link" : "button"} href="#contact">Contact me</a>
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
                {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
                <PauseButton onToggle={togglePaused} paused={paused} />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="projects-heading" className="shell pt-20 md:pt-32" data-nav="projects" id="projects">
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <h2 className="title md:col-span-6" id="projects-heading">Live client work</h2>
            <div className="max-w-[60ch] text-ash md:col-span-6 lg:col-span-5 lg:col-start-8">
              <p>{webProjectsIntro}</p>
              <p className="mt-3">Built with {webStack.join(", ")}.</p>
            </div>
          </div>

          <article className="mt-10 md:mt-14">
            <a aria-hidden="true" className="shot shot-ease" href={picklers.url} rel="noreferrer" tabIndex={-1} target="_blank">
              <img alt="" className="aspect-[16/10] object-cover object-top lg:aspect-[2/1]" decoding="async" height={1200} loading="lazy" src={picklers.images[0].src} width={1920} />
            </a>
            <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-5">
                <ProjectText site={picklers} />
              </div>
              <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                <Shot image={picklers.images[1]} />
              </div>
            </div>
          </article>

          <article className="mt-24 grid gap-8 md:mt-36 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Shot image={twc.images[0]} />
            </div>
            <div className="hidden md:col-span-4 md:block">
              <Shot image={twc.images[1]} />
            </div>
            <div className="md:col-span-8 lg:col-span-6">
              <ProjectText site={twc} />
            </div>
          </article>
        </section>

        <section aria-labelledby="demos-heading" className="shell pb-24 pt-28 md:pb-36 md:pt-44" data-nav="projects">
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <h2 className="title md:col-span-6" id="demos-heading">Building solo now</h2>
            <p className="max-w-[60ch] text-ash md:col-span-6 lg:col-span-5 lg:col-start-8">{ongoingIntro}</p>
          </div>
          <div className="mt-10 grid gap-16 md:mt-14 md:grid-cols-2 md:gap-8">
            {ongoingProjects.map((site) => (
              <article key={site.title}>
                <Shot image={site.images[0]} />
                <div className="mt-7">
                  <ProjectText site={site} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="thesis-heading" className="bg-bone text-night" data-nav="projects" id="thesis">
          <div className="shell py-20 md:py-32">
            <p>
              <span className="thesis-figure block">{thesis.accuracy}</span>
              <span className="mt-6 block text-xl md:text-2xl">test accuracy, with a macro AUC-ROC {thesis.auc}</span>
            </p>
            <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-5">
                <h2 className="subtitle" id="thesis-heading">{thesis.heading}</h2>
                <p className="mt-5 max-w-[60ch] text-slate">Undergraduate thesis: {thesis.title}.</p>
                <p className="mt-4 max-w-[60ch]">{thesis.body}</p>
                <p className="mt-4 max-w-[60ch] text-slate">Built with {thesisStack.join(", ")}.</p>
                {/* TODO: add GitHub or report link when available. */}
              </div>
              <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                <p className="max-w-[60ch]">{thesis.summary}</p>
                <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
                  {thesis.shots.map((shot) => (
                    <li key={shot.label}>
                      <Lightbox caption={shot.caption} className="block w-full" image={shot.image} title={shot.label}>
                        <span className="shot">
                          <img alt="" className="aspect-[3/4] object-cover object-top" decoding="async" height={shot.image.height} loading="lazy" src={shot.image.src} width={shot.image.width} />
                        </span>
                        <span className="link mt-1 max-w-full text-[0.75rem] sm:text-[0.8125rem] lg:text-base">
                          {shot.label}
                          <span className="sr-only"> screenshot, opens full size</span>
                        </span>
                      </Lightbox>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="experience-heading" className="shell py-24 md:py-36" data-nav="experience" id="experience">
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <h2 className="title" id="experience-heading">300 hours on a Construction ERP</h2>
              <p className="mt-7 text-xl">Full Stack Developer, OJT at <span className="whitespace-nowrap">ITECH-RAR</span> Solutions, Inc.</p>
              <p className="mt-1 text-ash">Mar 5 to Jun 22, 2026</p>
              <p className="mt-6 max-w-[60ch]">
                Worked across the full stack of a Construction ERP system developed for a business client.
              </p>
              <p className="mt-4 max-w-[60ch] text-ash">Built with {ojtStack.join(", ")}.</p>
            </div>
            <CertificateButton cert={ojtCertificate} className="w-full max-w-[20rem] md:col-span-4 md:max-w-none lg:col-span-3 lg:col-start-10" />
          </div>
          {ojtGroups.map((group) => (
            <div className="mt-16 md:mt-24" key={group.heading}>
              <h3 className="subtitle">{group.heading}</h3>
              <dl className="mt-6">
                {group.rows.map(([title, text]) => (
                  <div className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8 md:py-7" key={title}>
                    <dt className="text-xl font-semibold leading-snug tracking-[-0.01em] md:col-span-4">{title}</dt>
                    <dd className="max-w-[65ch] text-ash md:col-span-8">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </section>

        <section aria-labelledby="skills-heading" className="bg-coal" data-nav="skills" id="skills">
          <div className="shell py-24 md:py-32">
            <h2 className="title" id="skills-heading">Technical skills</h2>
            <p className="mt-5 max-w-[60ch] text-ash">Pick a project to see what it used, or a skill to see where I used it.</p>
            <SkillExplorer />
          </div>
        </section>

        <section aria-labelledby="education-heading" className="shell py-24 md:py-36" data-nav="education" id="education">
          <h2 className="title max-w-[14ch]" id="education-heading">Bachelor of Science in Computer Science</h2>
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
            <CertificateButton cert={diploma} className="w-full md:col-span-5" />
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <div className="flex items-center gap-4">
                <img alt="" className="size-16 rounded-full bg-white p-1.5" decoding="async" height={154} loading="lazy" src="/images/usc-logo.webp" width={160} />
                <p>
                  <span className="block text-xl font-semibold">University of San Carlos</span>
                  <span className="text-ash">2023 to 2026</span>
                </p>
              </div>
              <dl className="mt-8">
                {[
                  ["GWA", "1.54"],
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

        <section aria-labelledby="about-heading" className="shell pb-24 md:pb-36" data-nav="about" id="about">
          <h2 className="title" id="about-heading">About</h2>
          <p className="mt-8 max-w-[46ch] text-[clamp(1.375rem,2.5vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.015em]">
            I&apos;m a Computer Science graduate from the University of San Carlos. I build web
            applications end to end: Laravel and Vue.js during my 300-hour internship, and Next.js
            with PostgreSQL on two live court-booking sites. My focus is full-stack web development.
            I use AI coding tools in my daily workflow.
          </p>
          <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-8">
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
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-night to-transparent" />
          <div className="shell relative flex grow flex-col justify-between gap-20 pb-8 pt-28 md:pt-36">
            <div>
              <h2 className="text-[clamp(4rem,15vw,14rem)] font-bold leading-[0.88] tracking-[-0.045em]" id="contact-heading">Say hello.</h2>
              <a className="link mt-8 text-[clamp(1.125rem,2.4vw,2rem)]" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <footer className="flex flex-col gap-x-10 gap-y-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <p>
                {profile.location}
                <span className="block text-[#c3c4c8]">Open to new roles and projects</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-7">
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
                {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
                {profile.resume && <a className="link" download href={profile.resume}>Resume (PDF)</a>}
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
