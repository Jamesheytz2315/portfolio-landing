import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const profile = {
  name: "James Matthew C. Garcia",
  shortName: "James Garcia",
  email: "Jamesgarcia862@gmail.com",
  location: "Cebu City, Philippines",
  github: "https://github.com/Jamesheytz2315",
  linkedin: "", // TODO: paste your LinkedIn URL here. It stays hidden while empty.
  resume: "", // TODO: owner is finishing the resume. Set to "/resume/James-Garcia-Resume.pdf" when the final PDF is in public/resume/. Links stay hidden while empty.
};

const skills = [
  { label: "Core stack", items: ["Laravel", "PHP", "Vue.js", "MySQL", "Docker"], strong: true },
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "C"], strong: false },
  { label: "Web", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "REST API development", "Streamlit"], strong: false },
  { label: "Data and auth", items: ["PostgreSQL", "Prisma", "Eloquent ORM", "NextAuth"], strong: false },
  { label: "Machine learning", items: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "K-Means clustering", "Logistic regression"], strong: false },
  { label: "Tools", items: ["Git", "GitHub", "GitLab", "Nginx", "Railway", "Vercel", "Jupyter Notebook", "Claude AI"], strong: false },
];

const thesisStack = ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Streamlit", "Jupyter Notebook", "GitHub"];

const ojtStack = ["Laravel", "PHP", "Vue.js", "MySQL", "Docker", "JavaScript", "Tailwind CSS", "REST API development", "Eloquent ORM", "Git", "GitLab", "Nginx", "Claude AI"];

/* Where each skill was used, for the Skills filter. Skills missing here render as plain, unclickable pills. */
const skillUse = [
  { label: "OJT, Construction ERP", items: ojtStack },
  { label: "Client websites", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth", "Git", "GitHub", "Railway"] },
  { label: "ML thesis", items: [...thesisStack, "K-Means clustering", "Logistic regression"] },
  { label: "This portfolio", items: ["React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "Git", "GitHub", "Vercel"] },
];

type Certificate = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  linkLabel: string;
};

const ojtCertificate: Certificate = {
  src: "/images/certificates/ojt-certificate.webp",
  alt: "Certificate of completion from ITECH-RAR Solutions, Inc. awarded to James Matthew C. Garcia for 300 hours of internship, March 5 to June 22, 2026",
  width: 1600,
  height: 1242,
  title: "Certificate of completion",
  caption: "300 hours of internship, March 5 to June 22, 2026.",
  linkLabel: "View certificate",
};

const diploma: Certificate = {
  src: "/images/certificates/usc-diploma.webp",
  alt: "University of San Carlos diploma granting James Matthew Creer Garcia the degree of Bachelor of Science in Computer Science, given at Cebu City on May 26, 2026",
  width: 1400,
  height: 1075,
  title: "Diploma",
  caption: "Bachelor of Science in Computer Science, University of San Carlos. Given at Cebu City, May 26, 2026.",
  linkLabel: "View diploma",
};

const ojtGroups = [
  {
    heading: "What I built",
    rows: [
      ["Procurement module", "Built Purchase Request (PR) and Purchase Order (PO) workflows, including creation, editing, status tracking, and PO generation from approved requests, plus supplier management."],
      ["BOM import", "Implemented Excel-based Bill of Materials imports for materials and services, with row validation before saving to the database."],
      ["Access control and calendar", "Restricted features and actions across modules by user role and authority. Built calendar event and notes management features."],
    ],
  },
  {
    heading: "How I worked",
    rows: [
      ["Database and API", "Designed MySQL tables with Laravel migrations and wrote Eloquent/SQL queries for filtering, searching, and status tracking. Built Laravel controllers, routes, validation and REST API endpoints."],
      ["Frontend and tooling", "Built Vue.js components styled with Tailwind CSS. Ran Laravel, MySQL and Nginx in Docker and used Git/GitLab."],
      ["AI-assisted development", "Used Claude AI and agentic coding workflows for code generation, codebase analysis, debugging, and implementation planning."],
    ],
  },
];

const projects = [
  {
    title: "Clustering & Classification of Lifestyle Habits for Identifying Stress Levels",
    tag: "Machine learning",
    body: "Combined K-Means clustering and Multinomial Logistic Regression to analyze seven lifestyle factors and classify stress levels into Low, Medium and High.",
    stats: [["93.24%", "Test accuracy"], ["> 0.95", "Macro AUC-ROC"]],
    prototype: {
      summary: "Prototype app: enter seven daily habits to get a predicted stress level, a lifestyle cluster, the top contributing factors and personalized recommendations.",
      shots: [
        {
          label: "Input",
          caption: "Daily habits form: sleep, social media, work, physical activity, diet, smoking and alcohol.",
          image: { src: "/images/projects/thesis-input.webp", width: 911, height: 1182, alt: "Stress Level Predictor form with sliders for sleep, social media, work and physical activity hours, and menus for diet quality, smoking and alcohol" },
        },
        {
          label: "Results",
          caption: "Predicted stress level, lifestyle cluster and ranked contributing factors.",
          image: { src: "/images/projects/thesis-results.webp", width: 885, height: 1223, alt: "Results screen showing a Medium predicted stress level, the Balanced Lifestyle cluster, and three ranked contributing factors with research citations" },
        },
        {
          label: "Recommendations",
          caption: "Positive habits already in place and prioritized recommendations, with research citations.",
          image: { src: "/images/projects/thesis-recommendations.webp", width: 787, height: 1118, alt: "Positive habits list and three priority recommendations with research citations" },
        },
      ],
    },
  },
];

type WebProject = {
  title: string;
  place: string;
  url: string;
  summary: string;
  features: string[];
  images: { src: string; alt: string }[];
};

const webProjectsIntro = "Co-developed two live venue websites using a shared booking platform, contributing to both frontend and backend development.";

const webStack = ["Next.js 14", "React 18", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "NextAuth", "Railway"];

const webProjects: WebProject[] = [
  {
    title: "Picklers Ridge",
    place: "Mandaue City, Cebu",
    url: "https://picklersridge.com",
    summary: "Court-booking website for an indoor pickleball venue with four courts and a café. Players pick court-hours on a live schedule and pay by QR Ph. Staff run bookings, payment checks, the calendar and reports from an admin console.",
    features: ["Live court schedule", "QR Ph payments", "Admin console", "Open Play rotation board", "Desk store", "3+1 hour offers"],
    images: [
      { src: "/images/projects/picklers-ridge-home.jpg", alt: "Picklers Ridge home page with the venue hero and Book a court button" },
      { src: "/images/projects/picklers-ridge-booking.jpg", alt: "Picklers Ridge booking page showing the four-court schedule grid" },
    ],
  },
  {
    title: "TWC Pickleball Court",
    place: "Liloan, Cebu",
    url: "https://twcpickleballcourt.com",
    summary: "Court-booking website for an open-air venue with three LED-lit courts. Same booking and payment flow, plus rain handling: staff mark lost hours and players get vouchers to rebook.",
    features: ["Live court schedule", "QR Ph payments", "Rain vouchers", "Open Play and tournaments", "Admin console"],
    images: [
      { src: "/images/projects/twc-home.jpg", alt: "TWC Pickleball Court home page with the venue hero and booking buttons" },
      { src: "/images/projects/twc-booking.jpg", alt: "TWC Pickleball Court booking page showing the three-court schedule grid" },
    ],
  },
];

const certifications = [
  { title: "DataCamp: Associate Data Analyst", year: "2024" },
  { title: "PhilNITS: Half passer", year: "2025" },
];

const interests = [
  {
    title: "Music",
    description: "There is almost always a soundtrack playing while I work, rest, or explore new ideas.",
    visual: (
      <div className="flex h-12 items-end gap-2">
        {[32, 62, 45, 84, 55, 72, 38].map((height, index) => (
          <span
            className="icon-eq w-2 rounded-full bg-current"
            key={index}
            style={{
              height: `${height}%`,
              animationDuration: `${[1.1, 0.9, 1.3, 1, 1.4, 0.95, 1.2][index]}s`,
              animationDelay: `${index * 0.12}s`,
            }}
          />
        ))}
      </div>
    ),
  },
  {
    title: "Fitness",
    description: "Training keeps me disciplined, focused, and always working toward a better version of myself.",
    visual: (
      <div className="icon-lift flex items-center">
        <span className="h-8 w-2.5 bg-current" />
        <span className="h-px w-14 bg-current" />
        <span className="h-8 w-2.5 bg-current" />
      </div>
    ),
  },
  {
    title: "Flag football",
    description: "I enjoy the speed, teamwork, and quick decision-making that come with every game.",
    visual: (
      <div className="icon-wobble relative flex size-12 rotate-[-28deg] items-center justify-center rounded-[50%] border-2 border-current">
        <span className="h-7 w-px bg-current" />
        <span className="absolute h-px w-6 bg-current" />
      </div>
    ),
  },
  {
    title: "Games",
    description: "Games are where I unwind, solve problems, and appreciate the details behind great experiences.",
    visual: (
      <div className="relative h-10 w-[4.5rem] rounded-[1.25rem] border-2 border-current">
        <span className="absolute left-3 top-1/2 h-[3px] w-[18px] -translate-y-1/2 bg-current" />
        <span className="absolute left-[19.5px] top-1/2 h-[18px] w-[3px] -translate-y-1/2 bg-current" />
        <span className="icon-blink absolute right-[15px] top-2.5 size-2 rounded-full border border-current" />
        <span className="icon-blink absolute right-[25px] top-[21px] size-2 rounded-full border border-current [animation-delay:1s]" />
      </div>
    ),
  },
];

const sectionIds = ["experience", "projects", "skills", "education", "about", "contact"];

/* Decorative drifting clouds per day section: [top, width, duration s, delay s, opacity]. */
type Cloud = [top: string, width: string, duration: number, delay: number, opacity: number];

const clouds: Record<"dawn" | "morning" | "noon" | "afternoon", Cloud[]> = {
  dawn: [["6%", "min(26rem, 70vw)", 120, -30, 0.4], ["58%", "min(20rem, 55vw)", 90, -62, 0.3]],
  morning: [["4%", "min(22rem, 60vw)", 100, -70, 0.35], ["46%", "min(28rem, 75vw)", 140, -20, 0.3], ["82%", "min(18rem, 50vw)", 75, -40, 0.25]],
  noon: [["10%", "min(24rem, 65vw)", 110, -55, 0.45], ["68%", "min(20rem, 55vw)", 85, -15, 0.35]],
  afternoon: [["8%", "min(20rem, 55vw)", 95, -48, 0.35], ["60%", "min(26rem, 70vw)", 130, -90, 0.3]],
};

/* Full-viewport-width decorative layer, painted above the sun but below section content. */
const skyLayer = "pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden";

/* Scroll reveal: fade + slide-up once per element, staggered per batch. */
function useScrollReveal() {
  useLayoutEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    root.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        const batch = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
          );
        batch.forEach((el, i) => {
          el.style.setProperty("--i", String(Math.min(i, 6)));
          el.classList.add("is-visible");
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("js");
      targets.forEach((el) => {
        el.classList.remove("is-visible");
        el.style.removeProperty("--i");
      });
    };
  }, []);
}

/* Runs the paused CSS loops inside [data-play] only while that element is on screen. */
function usePlayInView() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-play]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.target.classList.toggle("is-playing", e.isIntersecting));
      },
      { rootMargin: "100px 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      targets.forEach((el) => el.classList.remove("is-playing"));
    };
  }, []);
}

/*
 * Active nav indicator: highlights the section crossing 40% of the viewport and slides
 * the shared bar under that link. Also marks the header as scrolled past 40px.
 */
function useActiveNav() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("header .nav-link"));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const header = document.querySelector<HTMLElement>("header");
    const list = document.querySelector<HTMLElement>("header nav ul");
    const indicator = document.querySelector<HTMLElement>("header .nav-indicator");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = "";
    let frame = 0;
    let alive = true;

    const place = () => {
      if (!indicator) return;
      const link = links.find((l) => l.getAttribute("href") === `#${current}`);
      if (!link) {
        delete indicator.dataset.active;
        return;
      }
      indicator.style.setProperty("--nav-x", `${link.offsetLeft + 8}px`);
      indicator.style.setProperty("--nav-w", String(link.offsetWidth - 16));
      indicator.dataset.active = "";
    };

    const update = () => {
      frame = 0;
      header?.toggleAttribute("data-scrolled", window.scrollY > 40);
      const line = window.innerHeight * 0.4;
      let id = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) id = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        id = sections[sections.length - 1]?.id ?? id;
      }
      if (id === current) return;
      current = id;
      place();
      if (!id && list) list.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
      links.forEach((link) => {
        if (link.getAttribute("href") === `#${id}`) {
          link.setAttribute("aria-current", "true");
          const item = link.parentElement;
          if (list && item) {
            list.scrollTo({
              left: item.offsetLeft - list.clientWidth / 2 + item.offsetWidth / 2,
              behavior: reduce ? "auto" : "smooth",
            });
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      place();
      onScroll();
    };

    update();
    document.fonts.ready.then(() => {
      if (alive) place();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
      header?.removeAttribute("data-scrolled");
      if (indicator) {
        delete indicator.dataset.active;
        indicator.style.removeProperty("--nav-x");
        indicator.style.removeProperty("--nav-w");
      }
    };
  }, []);
}

/*
 * Scroll-linked sun. Arcs from lower-left to lower-right until the sunset band is
 * centred in the viewport, then sinks behind the band's horizon (70%) and fades out.
 */
function useSky() {
  useEffect(() => {
    const band = document.querySelector<HTMLElement>("[data-sunset]");
    const sun = document.querySelector<HTMLElement>("[data-sun]");
    if (!band || !sun || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const props = ["--sun-x", "--sun-y", "--sun-o", "--sun-clip"];
    let frame = 0;

    const update = () => {
      frame = 0;
      if (root.hasAttribute("data-still")) return; // sun is hidden while paused
      const vw = root.clientWidth;
      const vh = window.innerHeight;
      const scroll = window.scrollY;
      const rect = band.getBoundingClientRect();
      const bandTop = rect.top + scroll;
      const end = Math.max(1, bandTop + rect.height / 2 - vh / 2);
      const out = bandTop + rect.height - vh / 2;
      const p = Math.min(1, Math.max(0, scroll / end));
      const setY = vh / 2 + rect.height * 0.2;
      const x = vw * (0.12 + 0.76 * p);
      const y = (1 - p) * vh * 0.78 + p * setY - Math.sin(Math.PI * p) * vh * 0.58;
      const opacity = scroll <= end ? 1 : Math.max(0, 1 - (scroll - end) / Math.max(1, out - end));
      const horizon = rect.top + rect.height * 0.7;
      const size = sun.offsetHeight;
      const clip = Math.min(size, Math.max(0, y + size / 2 - horizon));
      sun.style.setProperty("--sun-x", `${x}px`);
      sun.style.setProperty("--sun-y", `${y}px`);
      sun.style.setProperty("--sun-o", String(opacity));
      sun.style.setProperty("--sun-clip", `${clip}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    root.dataset.sky = "";
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.sky;
      props.forEach((prop) => sun.style.removeProperty(prop));
    };
  }, []);
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 16 16">
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Tags({ items, strong = false }: { items: string[]; strong?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          className={
            "tag rounded-full px-4 py-2 text-sm " +
            (strong ? "bg-ink text-moon" : "bg-white/50 ring-1 ring-inset ring-ink/15")
          }
          key={item}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* Skill groups with a project filter: pick a project to dim unrelated skills, pick a skill to see where it was used. */
function SkillExplorer() {
  const [filter, setFilter] = useState("");
  const [picked, setPicked] = useState("");
  const usedIn = (skill: string) => skillUse.filter((p) => p.items.includes(skill)).map((p) => p.label);
  const active = skillUse.find((p) => p.label === filter);

  return (
    <>
      <div aria-labelledby="skill-filter-label" className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-6" role="group">
        <p className="text-sm text-ink/70 sm:pt-1.5" id="skill-filter-label">Show skills from</p>
        <div className="flex flex-wrap gap-2">
          {["", ...skillUse.map((p) => p.label)].map((label) => (
            <button
              aria-pressed={filter === label}
              className="cursor-pointer rounded-full px-3.5 py-1.5 text-sm ring-1 ring-inset ring-ink/15 transition-colors hover:bg-white/70 aria-pressed:bg-ink aria-pressed:text-moon aria-pressed:ring-ink"
              key={label || "all"}
              onClick={() => setFilter(label)}
              type="button"
            >
              {label || "All"}
            </button>
          ))}
        </div>
      </div>
      {skills.map((group) => {
        const pickedHere = group.items.includes(picked);
        return (
          <div className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-6" key={group.label}>
            <h3 className="text-sm text-ink/70 sm:pt-2">{group.label}</h3>
            <div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const look =
                    "tag rounded-full px-4 py-2 text-sm " +
                    (group.strong ? "bg-ink text-moon" : "bg-white/50 ring-1 ring-inset ring-ink/15") +
                    (active && !active.items.includes(item) ? " is-dim" : "");
                  return (
                    <li className="flex" key={item}>
                      {usedIn(item).length ? (
                        <button
                          aria-pressed={picked === item}
                          className={look + " cursor-pointer aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-ink"}
                          onClick={() => setPicked(picked === item ? "" : item)}
                          type="button"
                        >
                          {item}
                        </button>
                      ) : (
                        <span className={look}>{item}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p aria-live="polite" className="text-sm text-ink/70">
                {pickedHere && (
                  <span className="mt-3 block">
                    <span className="font-medium text-ink">{picked}</span> used in {usedIn(picked).join(", ")}
                  </span>
                )}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}

type LightboxImage = { src: string; alt: string; width: number; height: number };

/* Thumbnail button that opens the full image in a native modal dialog (focus trap, Escape and focus return come from <dialog>). */
function Lightbox({
  image,
  title,
  caption,
  buttonClassName,
  dialogWidth,
  children,
}: {
  image: LightboxImage;
  title: string;
  caption: string;
  buttonClassName: string;
  dialogWidth: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button aria-haspopup="dialog" className={"group cursor-pointer text-left " + buttonClassName} onClick={() => dialog.current?.showModal()} type="button">
        {children}
      </button>
      <dialog
        aria-labelledby={titleId}
        className={"lightbox m-auto max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl bg-white/85 p-0 text-ink shadow-[0_10px_30px_-18px_rgb(16_32_46/0.45)] ring-1 ring-white/60 backdrop-blur-md backdrop:bg-ink/60 backdrop:backdrop-blur-sm " + dialogWidth}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        ref={dialog}
      >
        <div className="p-3 sm:p-4">
          <div className="flex items-start justify-between gap-4 px-1 pb-3">
            <div>
              <p className="font-semibold" id={titleId}>{title}</p>
              <p className="text-sm text-ink/70">{caption}</p>
            </div>
            <button
              className="inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full bg-ink px-5 text-sm font-medium text-moon transition-colors duration-200 hover:bg-ink/85"
              onClick={() => dialog.current?.close()}
              type="button"
            >
              Close
            </button>
          </div>
          <img alt={image.alt} className="block h-auto w-full rounded-2xl" decoding="async" height={image.height} src={image.src} width={image.width} />
        </div>
      </dialog>
    </>
  );
}

/* Certificate as a pinned paper thumbnail in a section's label column; opens full size in a Lightbox. */
function CertificateCard({ cert, dark = false }: { cert: Certificate; dark?: boolean }) {
  return (
    <Lightbox
      buttonClassName="mt-6 flex min-h-11 w-full max-w-[20rem] items-center gap-4 md:mt-8 md:flex-col md:items-start md:gap-3"
      caption={cert.caption}
      dialogWidth="w-[min(60rem,calc(100vw-2rem))]"
      image={{ src: cert.src, alt: cert.alt, width: cert.width, height: cert.height }}
      title={cert.title}
    >
      <span className="block w-28 shrink-0 rotate-[-1.5deg] rounded-xl bg-white p-1.5 shadow-[0_10px_30px_-18px_rgb(16_32_46/0.45)] ring-1 ring-ink/10 md:w-full">
        <img alt="" className="block h-auto w-full rounded-lg" decoding="async" height={cert.height} loading="lazy" src={cert.src} width={cert.width} />
      </span>
      <span
        className={
          "text-sm font-medium underline underline-offset-4 " +
          (dark ? "decoration-moon/40 group-hover:decoration-moon" : "decoration-ink/40 group-hover:decoration-ink")
        }
      >
        {cert.linkLabel}
      </span>
    </Lightbox>
  );
}

/* Screenshot in a frosted "browser window" frame; the top bar is decorative. */
function BrowserFrame({
  domain,
  image,
  className,
}: {
  domain: string;
  image: { src: string; alt: string };
  className: string;
}) {
  return (
    <div className={"overflow-hidden rounded-xl bg-white/45 ring-1 ring-white/60 backdrop-blur-sm md:rounded-2xl " + className}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 px-3 md:h-8">
        <span className="size-2 rounded-full bg-ink/20" />
        <span className="size-2 rounded-full bg-ink/20" />
        <span className="size-2 rounded-full bg-ink/20" />
        <span className="ml-2 truncate text-xs text-ink/70">{domain}</span>
      </div>
      <img
        alt={image.alt}
        className="block aspect-[16/10] w-full object-cover object-top"
        decoding="async"
        height={750}
        loading="lazy"
        src={image.src}
        width={1200}
      />
    </div>
  );
}

function Clouds({ items }: { items: Cloud[] }) {
  return (
    <div aria-hidden="true" className={skyLayer} data-play>
      {items.map(([top, width, duration, delay, opacity]) => (
        <span
          className="cloud"
          key={top}
          style={{ top, width, opacity, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}

/* Twinkling stars at deterministic, evenly spread positions (R2 low-discrepancy sequence). */
function Stars({
  count,
  seed,
  faint = false,
  children,
}: {
  count: number;
  seed: number;
  faint?: boolean;
  children?: ReactNode;
}) {
  return (
    <div aria-hidden="true" className={skyLayer + (faint ? " opacity-50" : "")} data-play>
      {Array.from({ length: count }, (_, i) => {
        const n = i + seed;
        const size = 1.5 + (i % 3) * 0.5;
        return (
          <span
            className="twinkle"
            key={i}
            style={{
              left: `${((n * 0.7548777) % 1) * 100}%`,
              top: `${((n * 0.5698403) % 1) * 100}%`,
              width: size,
              height: size,
              animationDuration: `${2.5 + ((n * 1.37) % 3.5)}s`,
              animationDelay: `${-((n * 0.83) % 5)}s`,
            }}
          />
        );
      })}
      {children}
    </div>
  );
}

/*
 * Stat tile whose number counts up once on first view. Screen readers get the final
 * value from the sr-only span; the animated copy is aria-hidden.
 */
function Stat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const text = el?.firstChild;
    const match = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(value);
    if (
      !el ||
      !(text instanceof Text) ||
      !match ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const [, prefix, number, suffix] = match;
    const target = Number(number);
    const decimals = number.split(".")[1]?.length ?? 0;
    const render = (n: number) => {
      text.nodeValue = `${prefix}${n.toFixed(decimals)}${suffix}`;
    };
    let frame = 0;
    render(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1200);
          render(target * (1 - (1 - t) ** 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      text.nodeValue = value;
    };
  }, [value]);

  return (
    <div className="flex flex-col-reverse rounded-3xl bg-white/45 p-4 ring-1 ring-white/60 sm:p-5 md:p-6">
      <dt className="mt-1 text-sm text-ink/70">{label}</dt>
      <dd className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl md:text-6xl">
        <span className="sr-only">{value}</span>
        <span aria-hidden="true" className="tabular-nums" ref={ref}>{value}</span>
      </dd>
    </div>
  );
}

export default function App() {
  useScrollReveal();
  useActiveNav();
  useSky();
  usePlayInView();
  const [still, setStill] = useState<boolean>(false);

  /* WCAG 2.2.2: html[data-still] pauses the ambient loops and hides the sun (see index.css). */
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-still", still);
    if (!still) window.dispatchEvent(new Event("scroll")); // let useSky re-place the sun
    return () => root.removeAttribute("data-still");
  }, [still]);

  return (
    <div className="flow-root min-h-screen overflow-x-clip bg-(--sky-dawn) text-ink" id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-moon">Skip to content</a>
      <div aria-hidden="true" className="sun" data-sun />
      <div aria-hidden="true" className="grain" />
      <header className="sticky top-3 z-20 mx-3 mt-3 md:mx-5">
        <div className="header-pill mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 rounded-full bg-white/65 pl-5 pr-1.5 shadow-[0_10px_30px_-18px_rgb(16_32_46/0.45)] ring-1 ring-ink/10 backdrop-blur-md">
          <a className="whitespace-nowrap py-3 font-semibold" href="#top">
            {profile.shortName}
          </a>
          <nav aria-label="Primary navigation" className="min-w-0">
            <ul className="relative flex items-center gap-3 overflow-x-auto scroll-px-6 py-1 pl-1 pr-7 text-sm font-medium [mask-image:linear-gradient(to_right,#000_calc(100%-24px),transparent)] [scrollbar-width:none] lg:pr-1 lg:[mask-image:none] [&::-webkit-scrollbar]:hidden">
              <li><a className="nav-link" href="#experience">Experience</a></li>
              <li><a className="nav-link" href="#projects">Projects</a></li>
              <li><a className="nav-link" href="#skills">Skills</a></li>
              <li><a className="nav-link" href="#education">Education</a></li>
              <li><a className="nav-link" href="#about">About</a></li>
              <li><a className="nav-link" href="#contact">Contact</a></li>
              {profile.resume && (
                <li>
                  <a
                    className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-5 text-moon transition-colors duration-200 hover:bg-ink/85 focus-visible:outline-offset-[-5px]"
                    download
                    href={profile.resume}
                  >
                    Resume
                  </a>
                </li>
              )}
              <li aria-hidden="true" className="nav-indicator" />
            </ul>
          </nav>
        </div>
      </header>

      <main className="focus:outline-none" id="main" tabIndex={-1}>
        {/* Hero (dawn) */}
        <section className="sky-dawn">
          <div className="relative z-[1] mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-10">
            <Clouds items={clouds.dawn} />
            <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="hero-rise inline-flex items-start gap-2.5 rounded-2xl bg-white/60 px-4 py-2 text-sm font-medium [--d:60ms] sm:rounded-full">
                  <span aria-hidden="true" className="mt-[0.4rem] size-2 shrink-0 rounded-full bg-sea" />
                  Open to entry-level software development roles
                </p>
                <h1 className="mt-6 text-[clamp(2.5rem,6vw,5.75rem)] font-semibold leading-[0.9] tracking-[-0.03em]">
                  <span className="hero-line"><span>James Matthew</span></span>{" "}
                  <span className="hero-line"><span>Garcia</span></span>
                </h1>
                <p className="hero-rise mt-6 text-[clamp(1.375rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em] [--d:180ms]">
                  Full Stack Developer{" "}
                  <span className="mt-1 block text-lg font-normal tracking-normal text-ink/70 md:text-xl">
                    Laravel, Vue.js and MySQL
                  </span>
                </p>
                <p className="hero-rise mt-6 max-w-[36rem] text-ink/70 [--d:260ms] md:text-lg">
                  Computer Science graduate with 300 hours of full stack OJT on a
                  Construction ERP. I build web application features with Laravel,
                  PHP, Vue.js and MySQL. Projects include two live court-booking
                  websites and a machine learning thesis.
                </p>
                <div className="hero-rise mt-8 flex flex-wrap items-center gap-3 [--d:340ms]">
                  {profile.resume && (
                    <a
                      className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-medium text-moon transition-colors duration-200 hover:bg-ink/85 focus-visible:outline-ink"
                      download
                      href={profile.resume}
                    >
                      Download resume
                    </a>
                  )}
                  <a
                    className={
                      "inline-flex min-h-12 items-center rounded-full px-6 text-sm font-medium transition-colors duration-200 " +
                      (profile.resume
                        ? "border border-ink/60 hover:bg-white/50"
                        : "bg-ink text-moon hover:bg-ink/85 focus-visible:outline-ink")
                    }
                    href="#contact"
                  >
                    Contact me
                  </a>
                </div>
                <div className="hero-rise mt-3 flex flex-wrap gap-x-6 [--d:420ms]">
                  <a className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink" href={profile.github} rel="noreferrer" target="_blank">
                    GitHub <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                  {profile.linkedin && (
                    <a className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink" href={profile.linkedin} rel="noreferrer" target="_blank">
                      LinkedIn <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  )}
                  <a className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink" href="#experience">
                    View experience <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <figure className="relative order-first mx-auto w-40 sm:w-56 md:order-none md:col-span-5 md:mx-0 md:w-full md:max-w-[22rem] md:justify-self-end">
                <div
                  aria-hidden="true"
                  className="hero-glow absolute -inset-[30%] bg-[radial-gradient(closest-side,rgb(246_217_168/0.55),transparent)]"
                />
                <img
                  alt={`Portrait of ${profile.name}`}
                  className="arch hero-portrait relative aspect-[4/5] w-full object-cover"
                  decoding="async"
                  fetchPriority="high"
                  height={1000}
                  onError={(e) => {
                    e.currentTarget.closest("figure")?.setAttribute("hidden", "");
                  }}
                  src="/images/profile.jpg"
                  width={800}
                />
                <span aria-hidden="true" className="arch hero-portrait pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/70" />
                <figcaption className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-medium backdrop-blur-sm">
                  Cebu City, PH
                </figcaption>
              </figure>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <dt className="text-sm text-ink/70">Education</dt>
                <dd className="mt-1">BS Computer Science, USC, 2026<span className="block">Dean&apos;s Lister</span></dd>
              </div>
              <div>
                <dt className="text-sm text-ink/70">Experience</dt>
                <dd className="mt-1">300-hour Full Stack OJT</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Experience (morning) */}
        <section aria-labelledby="experience-heading" className="sky-morning" id="experience">
          <div className="relative z-[1] mx-auto grid max-w-[1200px] gap-8 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
            <Clouds items={clouds.morning} />
            <div className="-mb-5 md:sticky md:top-24 md:col-span-3 md:mb-0 md:self-start">
              <h2 data-reveal className="section-label" id="experience-heading">Experience</h2>
              <p data-reveal className="mt-8 flex flex-wrap gap-x-4 gap-y-1 md:mt-2 md:flex-col">
                <span className="font-medium">ITECH-RAR Solutions, Inc.</span>{" "}
                <span className="text-ink/70">Mar 5 to Jun 22, 2026</span>{" "}
                <span className="text-ink/70">300 hours</span>
              </p>
              <CertificateCard cert={ojtCertificate} />
            </div>
            <div className="md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
              <h3 data-reveal className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Full Stack Developer, OJT
              </h3>
              <p data-reveal className="mt-5 max-w-[65ch] text-ink/70">
                Worked across the full stack of a Construction ERP system developed for a business client.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
                <p className="text-sm text-ink/70 sm:pt-2">Stack</p>
                <Tags items={ojtStack} />
              </div>
              <div className="mt-10 rounded-3xl bg-white/45 p-6 ring-1 ring-white/60 backdrop-blur-sm md:p-8">
                {ojtGroups.map((group, index) => (
                  <div className={index ? "mt-8 border-t border-white/70 pt-8" : ""} key={group.heading}>
                    <h4 className="text-sm font-medium text-ink/70">{group.heading}</h4>
                    <dl className="mt-4 divide-y divide-white/70">
                      {group.rows.map(([title, text]) => (
                        <div className="py-4 first:pt-0 last:pb-0" key={title}>
                          <dt className="font-semibold">{title}</dt>
                          <dd className="mt-1 max-w-[65ch] text-[0.9375rem] leading-relaxed text-ink/70">{text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects (noon) */}
        <section aria-labelledby="projects-heading" className="sky-noon" id="projects">
          <div className="relative z-[1] mx-auto grid max-w-[1200px] gap-8 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
            <Clouds items={clouds.noon} />
            <div className="md:sticky md:top-24 md:col-span-3 md:self-start">
              <h2 data-reveal className="section-label" id="projects-heading">Projects</h2>
            </div>
            <div className="md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
              <h3 data-reveal className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">Client websites</h3>
              <p className="mt-3 max-w-[65ch] text-ink/70">{webProjectsIntro}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
                <p className="text-sm text-ink/70 sm:pt-2">Stack</p>
                <Tags items={webStack} />
              </div>
              {webProjects.map((site, index) => (
                <article className={"web-project " + (index ? "mt-20 md:mt-28" : "mt-10")} key={site.title}>
                  <div className="relative md:mb-24" data-reveal>
                    {site.images.map((image, i) => (
                      <BrowserFrame
                        className={
                          i === 0
                            ? "shot-main shadow-[0_10px_30px_-18px_rgb(16_32_46/0.45)]"
                            : "shot-side hidden shadow-[0_18px_40px_-16px_rgb(16_32_46/0.55)] md:absolute md:-bottom-10 md:-right-4 md:block lg:-right-6 md:w-[55%]"
                        }
                        domain={new URL(site.url).host}
                        image={image}
                        key={image.src}
                      />
                    ))}
                  </div>
                  <h4 className="mt-8 text-balance text-[clamp(1.375rem,2.2vw,1.875rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                    {site.title}
                  </h4>
                  <p className="mt-2 flex flex-wrap items-center gap-x-5">
                    <span className="text-ink/70">{site.place}</span>
                    <a className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink" href={site.url} rel="noreferrer" target="_blank">
                      Visit site <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </p>
                  <p className="mt-3 max-w-[65ch] text-ink/70">{site.summary}</p>
                  <p className="mt-4 max-w-[65ch] text-sm text-ink/70">
                    <span className="font-medium text-ink">Features: </span>
                    {site.features.join(", ")}
                  </p>
                </article>
              ))}
              <h3 data-reveal className="mt-20 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] md:mt-28">Undergraduate thesis</h3>
              {projects.map((project) => (
                <article key={project.title}>
                  <h4 data-reveal className="mt-6 text-balance text-[clamp(1.375rem,2.2vw,1.875rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-ink/70">{project.tag}</p>
                  <p className="mt-5 max-w-[65ch] text-ink/70">{project.body}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
                    <p className="text-sm text-ink/70 sm:pt-2">Stack</p>
                    <Tags items={thesisStack} />
                  </div>
                  <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                    {project.stats.map(([value, label]) => (
                      <Stat key={label} label={label} value={value} />
                    ))}
                  </dl>
                  <p className="mt-10 max-w-[65ch] text-ink/70">{project.prototype.summary}</p>
                  <ul className="-mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
                    {project.prototype.shots.map((shot) => (
                      <li className="w-[62%] shrink-0 snap-start sm:w-auto" key={shot.label}>
                        <Lightbox
                          buttonClassName="block w-full"
                          caption={shot.caption}
                          dialogWidth="w-[min(40rem,calc(100vw-2rem))]"
                          image={shot.image}
                          title={shot.label}
                        >
                          <span className="block rounded-2xl bg-ink p-1.5 shadow-[0_10px_30px_-18px_rgb(16_32_46/0.45)] ring-1 ring-white/60">
                            <img
                              alt=""
                              className="block aspect-[3/4] w-full rounded-xl object-cover object-top"
                              decoding="async"
                              height={shot.image.height}
                              loading="lazy"
                              src={shot.image.src}
                              width={shot.image.width}
                            />
                          </span>
                          <span className="mt-2.5 flex min-h-11 items-center text-sm font-medium underline decoration-ink/40 underline-offset-4 group-hover:decoration-ink">
                            {shot.label}
                            <span className="sr-only"> screenshot, opens full size</span>
                          </span>
                        </Lightbox>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
              {/* TODO: add GitHub or report link when available. */}
            </div>
          </div>
        </section>

        {/* Skills (afternoon) */}
        <section aria-labelledby="skills-heading" className="sky-afternoon" id="skills">
          <div className="relative z-[1] mx-auto grid max-w-[1200px] gap-8 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
            <Clouds items={clouds.afternoon} />
            <div className="md:sticky md:top-24 md:col-span-3 md:self-start">
              <h2 data-reveal className="section-label" id="skills-heading">Technical skills</h2>
            </div>
            <div className="grid gap-6 md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
              <SkillExplorer />
            </div>
          </div>
        </section>

        <div aria-hidden="true" className="sky-sunset h-[28vh] min-h-[180px] md:h-[24vh]" data-sunset />

        {/* Education (dusk) */}
        <section aria-labelledby="education-heading" className="sky-dusk text-moon" id="education">
          <div className="relative z-[1] mx-auto grid max-w-[1200px] gap-8 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
            <Stars count={10} faint seed={3} />
            <div className="-mb-5 md:sticky md:top-24 md:col-span-3 md:mb-0 md:self-start">
              <h2 data-reveal className="section-label" id="education-heading">Education</h2>
              <p data-reveal className="mt-8 flex flex-wrap gap-x-4 gap-y-1 md:mt-2 md:flex-col">
                <span className="font-medium">University of San Carlos</span>{" "}
                <span className="text-moon/72">2023 to 2026</span>
              </p>
              <CertificateCard cert={diploma} dark />
            </div>
            <div className="md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
              <h3 data-reveal className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Bachelor of Science in Computer Science
              </h3>
              <dl className="mt-10 divide-y divide-white/10 rounded-3xl bg-white/6 p-6 ring-1 ring-white/12 md:p-8">
                <div className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
                  <dt className="text-sm text-moon/72">GWA</dt>
                  <dd className="text-lg">1.54</dd>
                </div>
                <div className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
                  <dt className="text-sm text-moon/72">Honors</dt>
                  <dd className="text-lg">Dean&apos;s Lister</dd>
                </div>
                <div className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
                  <dt className="text-sm text-moon/72">Senior high school</dt>
                  <dd className="text-lg">
                    STEM, University of San Carlos{" "}
                    <span className="ml-2 text-moon/72">2021 to 2023</span>
                  </dd>
                </div>
                {certifications.map((cert) => (
                  <div
                    className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6"
                    key={cert.title}
                  >
                    <dt className="text-sm text-moon/72">Certification</dt>
                    <dd className="text-lg">
                      {cert.title}{" "}
                      <span className="ml-2 text-moon/72">{cert.year}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* About (night) */}
        <section aria-labelledby="about-heading" className="sky-night text-moon" id="about">
          <div className="relative z-[1] mx-auto grid max-w-[1200px] gap-8 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
            <Stars count={14} seed={17} />
            <div className="md:sticky md:top-24 md:col-span-3 md:self-start">
              <h2 data-reveal className="section-label" id="about-heading">About</h2>
            </div>
            <div className="md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
              <p data-reveal className="text-balance text-[clamp(1.625rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                I&apos;m eager to learn from real-world experience, contribute to
                team projects, and grow into a reliable and capable developer.
              </p>
              <div className="mt-10">
                <p className="text-sm text-moon/72">Languages</p>
                <p className="mt-1 text-lg">English, Filipino</p>
              </div>
              <div className="mt-16">
                <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.02em]">Beyond the screen</h3>
                <div data-play data-reveal className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                  {interests.map((interest) => (
                    <article key={interest.title}>
                      <div aria-hidden="true" className="flex h-12 items-center text-moon/60">
                        {interest.visual}
                      </div>
                      <h4 className="mt-4 text-xl font-semibold">{interest.title}</h4>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-moon/72">{interest.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact (deep night) */}
        <section aria-labelledby="contact-heading" className="sky-deep text-moon" id="contact">
          <div className="relative z-[1] mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
            <Stars count={12} seed={31}>
              <span className="shooting-star" />
            </Stars>
            <h2 data-reveal className="section-label" id="contact-heading">Contact</h2>
            <a
              data-reveal
              className="group mt-8 flex items-end gap-6 md:gap-12"
              href={`mailto:${profile.email}`}
            >
              <span className="text-[clamp(3rem,11vw,9rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
                Say hello.
                <span className="sr-only"> Email {profile.shortName}</span>
              </span>
              <span className="mb-2 flex size-14 shrink-0 items-center justify-center rounded-full border border-moon/60 transition-colors duration-200 group-hover:bg-moon group-hover:text-ink md:mb-4 md:size-20">
                <ArrowIcon />
              </span>
            </a>
            <footer className="mt-16 flex flex-col gap-6 text-sm text-moon/72 sm:flex-row sm:items-end sm:justify-between md:mt-24">
              <div>
                <a className="-my-3 block py-3 font-medium text-moon underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <span className="block">{profile.location}</span>{" "}
                <span className="block">Open to entry-level software development roles</span>
              </div>
              <div className="flex flex-wrap gap-6">
                <a className="-my-3 inline-block py-3 hover:text-moon" href={profile.github} rel="noreferrer" target="_blank">
                  GitHub
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                {profile.linkedin && (
                  <a className="-my-3 inline-block py-3 hover:text-moon" href={profile.linkedin} rel="noreferrer" target="_blank">
                    LinkedIn
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                )}
                {profile.resume && (
                  <a className="-my-3 inline-block py-3 hover:text-moon" download href={profile.resume}>
                    Resume (PDF)
                  </a>
                )}
              </div>
              <div className="flex flex-wrap gap-6">
                <button
                  aria-pressed={still}
                  className="-my-3 inline-flex cursor-pointer items-center gap-2 py-3 hover:text-moon aria-pressed:text-moon motion-reduce:hidden"
                  onClick={() => setStill((s) => !s)}
                  type="button"
                >
                  <span
                    aria-hidden="true"
                    className={"size-2 rounded-full border border-current" + (still ? " bg-current" : "")}
                  />
                  Pause animations
                </button>
                <a className="-my-3 inline-block py-3 hover:text-moon" href="#top">
                  Back to top <span aria-hidden="true">↑</span>
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
