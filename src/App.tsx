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
  features?: string[];
  stack?: string[];
  status?: string;
  linkLabel?: string;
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

const ongoingIntro = "Demo websites I'm designing and building solo, based on two Cebu businesses. Both are still in progress and are not the businesses' official sites.";

const ongoingProjects: WebProject[] = [
  {
    title: "Nadine Optical",
    place: "Eye clinic, Lahug, Cebu City",
    url: "https://nadine-optical.vercel.app",
    status: "Solo demo, in progress",
    linkLabel: "View demo",
    summary: "Front-end demo with a photo hero, services, a five-step eye-exam booking form and a staff page for bookings and messages. Booking rules live in one module covered by 16 unit tests.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vitest", "Vercel"],
    images: [
      { src: "/images/projects/nadine-optical-home.jpg", alt: "Nadine Optical demo home page with a clinic photo, the headline Expert eye care, within your budget, and a Schedule an Eye Exam card" },
      { src: "/images/projects/nadine-optical-booking.jpg", alt: "Nadine Optical demo booking section with five steps and a choice of eye exams and fittings" },
    ],
  },
  {
    title: "Chocolate Cakes by Nicole",
    place: "Bakery with ten branches across Cebu",
    url: "https://chocolate-cakes-by-nicole.vercel.app",
    status: "Solo demo, in progress",
    linkLabel: "View demo",
    summary: "One-page site with the signature cake, the menu, the bakery's SunStar Best of Cebu awards, how to order and a branch list with call and text buttons. Every fact on the page cites its source.",
    stack: ["JavaScript", "Vite", "CSS", "Schema.org", "Vercel"],
    images: [
      { src: "/images/projects/chocolate-cakes-home.jpg", alt: "Chocolate Cakes by Nicole demo home page with the bakery name over a dark chocolate cake photo" },
      { src: "/images/projects/chocolate-cakes-branches.jpg", alt: "Chocolate Cakes by Nicole demo branch list, 10 branches across Cebu, with call buttons" },
    ],
  },
];

const philnitsPassers: Certificate = {
  src: "/images/certificates/philnits-fe-passers.webp",
  alt: "University of San Carlos official list of PM passers of the Fundamental Information Technology Engineers (FE) exam, with Garcia, James Matthew Creer highlighted",
  width: 1000,
  height: 1000,
  title: "PhilNITS FE exam, PM passers",
  caption: "Official list of University of San Carlos passers, 2025.",
  linkLabel: "View passer list",
};

const datacampCertificate: Certificate = {
  src: "/images/certificates/datacamp-associate-data-analyst.webp",
  alt: "DataCamp certificate confirming that James Matthew Garcia has been certified as an Associate Data Analyst, certified on May 31, 2024, certificate ID DAA0018563657408",
  width: 1098,
  height: 630,
  title: "DataCamp Associate Data Analyst",
  caption: "Certified on May 31, 2024. Certificate ID DAA0018563657408.",
  linkLabel: "View certificate",
};

const certifications: { title: string; year: string; proof?: Certificate }[] = [
  { title: "DataCamp: Associate Data Analyst", year: "2024", proof: datacampCertificate },
  { title: "PhilNITS: Half passer", year: "2025", proof: philnitsPassers },
];

const aboutFacts = [
  ["Based in", profile.location],
  ["Open to", "New roles and projects"],
  ["Languages", "English, Filipino"],
  ["Focus", "Full-stack web development"],
];

/* Shared props for the line-art interest icons: 64x48, drawn in currentColor. */
const iconProps = {
  width: 64,
  height: 48,
  viewBox: "0 0 64 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

type InterestSound = "music" | "fitness" | "football" | "games";

const interests: { title: string; description: string; sound: InterestSound; visual: ReactNode }[] = [
  {
    title: "Music",
    sound: "music",
    description: "Usually something playing while I work.",
    visual: (
      <svg {...iconProps}>
        <path d="M13 31v-6a19 19 0 0 1 38 0v6" />
        <rect height="14" rx="3.5" width="8" x="9" y="29" />
        <rect height="14" rx="3.5" width="8" x="47" y="29" />
        {[
          [25, 34, 1.1],
          [29.5, 27, 0.9],
          [34.5, 31, 1.3],
          [39, 36, 1],
        ].map(([x, top, duration], index) => (
          <line
            className="icon-eq"
            key={x}
            strokeWidth={2.5}
            style={{ animationDuration: `${duration}s`, animationDelay: `${index * 0.15}s` }}
            x1={x}
            x2={x}
            y1="42"
            y2={top}
          />
        ))}
        <g className="icon-note">
          <path d="M58 3.5v9.5M58 3.5c2.5.5 4 2 4.5 4.5" strokeWidth={1.5} />
          <ellipse cx="55.8" cy="13.2" fill="currentColor" rx="2.4" ry="1.9" stroke="none" />
        </g>
      </svg>
    ),
  },
  {
    title: "Fitness",
    sound: "fitness",
    description: "Training keeps me disciplined and focused.",
    visual: (
      <svg {...iconProps}>
        <g className="icon-lift">
          <path d="M18 24h28" />
          <rect height="22" rx="2" width="6" x="12" y="13" />
          <rect height="22" rx="2" width="6" x="46" y="13" />
          <rect height="13" rx="2" width="5" x="7" y="17.5" />
          <rect height="13" rx="2" width="5" x="52" y="17.5" />
        </g>
      </svg>
    ),
  },
  {
    title: "Flag football",
    sound: "football",
    description: "I like the speed, teamwork and quick decisions.",
    visual: (
      <svg {...iconProps}>
        <g className="icon-wobble">
          <g transform="rotate(-28 32 24)">
            <path d="M8 24c9-15.5 39-15.5 48 0-9 15.5-39 15.5-48 0Z" />
            <path d="M16.5 17.5c-2 4-2 9 0 13M47.5 17.5c2 4 2 9 0 13" />
            <path d="M24 24h16M27 21v6M32 21v6M37 21v6" strokeWidth={1.5} />
          </g>
        </g>
      </svg>
    ),
  },
  {
    title: "Games",
    sound: "games",
    description: "Where I unwind and solve problems.",
    visual: (
      <svg {...iconProps}>
        <g className="icon-pad">
          <path d="M20 12h24a12 12 0 0 1 11.6 9l3.2 12.4a6 6 0 0 1-10.4 5.2L43 32H21l-5.4 6.6a6 6 0 0 1-10.4-5.2L8.4 21A12 12 0 0 1 20 12Z" />
          <path d="M16 22h8M20 18v8" />
          <circle className="icon-blink" cx="42" cy="19.5" r="2.2" />
          <circle className="icon-blink [animation-delay:1s]" cx="47.5" cy="25" r="2.2" />
        </g>
      </svg>
    ),
  },
];

const sectionIds = ["experience", "projects", "skills", "education", "about", "contact"];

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

/*
 * Interest sound effects, synthesised with the Web Audio API (no audio files). Each one is under a second.
 * `at` is the AudioContext time to start; every node stops itself.
 */
type ToneOptions = {
  type: OscillatorType;
  freq: number;
  to?: number;
  at: number;
  length: number;
  peak: number;
  attack?: number;
};

function tone(ctx: AudioContext, out: AudioNode, { type, freq, to, at, length, peak, attack = 0.005 }: ToneOptions) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.05);
  return osc;
}

const interestSounds: Record<InterestSound, (ctx: AudioContext, out: AudioNode, at: number) => void> = {
  // A bright major-seven arpeggio, plucked upward.
  music: (ctx, out, at) => {
    [523.25, 659.25, 783.99, 987.77, 1318.51].forEach((freq, i) => {
      tone(ctx, out, { type: "triangle", freq, at: at + i * 0.06, length: 0.7, peak: 0.08 });
    });
  },
  // The dumbbell comes back down: a low thud plus inharmonic metal partials, timed to the drop in the animation.
  fitness: (ctx, out, at) => {
    const drop = at + 0.36;
    tone(ctx, out, { type: "sine", freq: 150, to: 50, at: drop, length: 0.2, peak: 0.3 });
    [
      [523, 0.08, 0.55],
      [1307, 0.055, 0.4],
      [2087, 0.035, 0.3],
      [3011, 0.02, 0.2],
    ].forEach(([freq, peak, length]) => tone(ctx, out, { type: "sine", freq, at: drop, length, peak }));
  },
  // Referee whistle: two pea-whistle blasts (a high tone with a fast trill).
  football: (ctx, out, at) => {
    [
      [0, 0.16],
      [0.22, 0.32],
    ].forEach(([offset, length]) => {
      const start = at + offset;
      const osc = tone(ctx, out, { type: "sine", freq: 2750, at: start, length, peak: 0.05, attack: 0.02 });
      const trill = ctx.createOscillator();
      const depth = ctx.createGain();
      trill.frequency.value = 32;
      depth.gain.value = 150;
      trill.connect(depth).connect(osc.frequency);
      trill.start(start);
      trill.stop(start + length + 0.05);
    });
  },
  // Retro coin pickup: two square-wave notes.
  games: (ctx, out, at) => {
    tone(ctx, out, { type: "square", freq: 987.77, at, length: 0.08, peak: 0.04, attack: 0.002 });
    tone(ctx, out, { type: "square", freq: 1318.51, at: at + 0.08, length: 0.42, peak: 0.04, attack: 0.002 });
  },
};

/*
 * Plays interest sounds. Browsers only allow audio after the visitor has interacted with the page, so hover
 * sounds stay silent until the first click, tap or key press; a click on an icon always counts. The on/off
 * choice is remembered in localStorage.
 */
function useInterestAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const outRef = useRef<GainNode | null>(null);
  const unlocked = useRef(false);
  const [soundOn, setSoundOn] = useState(() => {
    try {
      return localStorage.getItem("interest-sound") !== "off";
    } catch {
      return true;
    }
  });
  useEffect(() => {
    const unlock = () => {
      unlocked.current = true;
    };
    window.addEventListener("pointerdown", unlock, { capture: true, once: true });
    window.addEventListener("keydown", unlock, { capture: true, once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock, { capture: true });
      window.removeEventListener("keydown", unlock, { capture: true });
      void ctxRef.current?.close();
      ctxRef.current = null;
    };
  }, []);
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    try {
      localStorage.setItem("interest-sound", next ? "on" : "off");
    } catch {
      // Storage blocked: the choice lasts for this visit only.
    }
  };
  const play = (sound: InterestSound, fromGesture: boolean) => {
    if (!soundOn || (!fromGesture && !unlocked.current) || !("AudioContext" in window)) return;
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
      outRef.current = ctxRef.current.createGain();
      outRef.current.gain.value = 0.8;
      outRef.current.connect(ctxRef.current.destination);
    }
    const ctx = ctxRef.current;
    const out = outRef.current;
    if (!out) return;
    if (ctx.state === "suspended") void ctx.resume();
    interestSounds[sound](ctx, out, ctx.currentTime + 0.02);
  };
  return { soundOn, toggleSound, play };
}

/* One "Beyond the screen" item. Hovering (mouse) or pressing the icon plays its sound and a one-shot reaction. */
function Interest({
  interest,
  onPlay,
}: {
  interest: (typeof interests)[number];
  onPlay: (sound: InterestSound, fromGesture: boolean) => void;
}) {
  const [active, setActive] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const fire = (fromGesture: boolean) => {
    if (active) return;
    onPlay(interest.sound, fromGesture);
    setActive(true);
    timer.current = window.setTimeout(() => setActive(false), 900);
  };
  return (
    <article className="interest" data-active={active || undefined}>
      <button
        aria-label={`Play the ${interest.title.toLowerCase()} sound`}
        className="flex h-12 items-center rounded-sm text-moon/60 transition-colors duration-200 hover:text-moon focus-visible:text-moon"
        onClick={() => fire(true)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") fire(false);
        }}
        type="button"
      >
        <span aria-hidden="true" className="contents">
          {interest.visual}
        </span>
      </button>
      <h4 className="mt-4 text-lg font-semibold">{interest.title}</h4>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-moon/72">{interest.description}</p>
    </article>
  );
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
 * Cursor spotlight on each paper dot grid (day and night): a small layer of accent dots trails the mouse with
 * a short ease (transform only), its dot grid offset through --gx/--gy so the dots land exactly on the paper grid.
 * Mouse and trackpad only; off under reduced motion, and hidden by CSS under html[data-still].
 */
function usePaperSpotlight() {
  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const tile = 24; // must match the .paper::before background-size
    const cleanups = [...document.querySelectorAll<HTMLElement>(".paper")].map((paper) => {
      const spot = paper.querySelector<HTMLElement>(":scope > [data-spot]");
      if (!spot) return () => {};
      let frame = 0;
      let last = 0;
      let on = false;
      const target = { x: 0, y: 0 };
      const pos = { x: 0, y: 0 };
      const place = () => {
        const half = spot.offsetWidth / 2;
        const left = pos.x - half;
        const top = pos.y - half;
        const gridX = (paper.clientWidth - tile) / 2; // the grid is positioned at 50% 0
        spot.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        spot.style.setProperty("--gx", `${gridX - left}px`);
        spot.style.setProperty("--gy", `${-top}px`);
      };
      const tick = (now: number) => {
        // Frame-rate independent ease: covers about 22% of the remaining distance per 60 Hz frame.
        const ease = 1 - Math.pow(0.78, (now - last) / 16.7);
        last = now;
        pos.x += (target.x - pos.x) * ease;
        pos.y += (target.y - pos.y) * ease;
        place();
        const settled = Math.abs(target.x - pos.x) < 0.3 && Math.abs(target.y - pos.y) < 0.3;
        frame = settled ? 0 : requestAnimationFrame(tick);
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const rect = paper.getBoundingClientRect();
        target.x = e.clientX - rect.left;
        target.y = e.clientY - rect.top;
        if (!on) {
          // Appear where the cursor is instead of sliding in from the last exit point.
          on = true;
          pos.x = target.x;
          pos.y = target.y;
          place();
          spot.classList.add("is-on");
          return;
        }
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      };
      const leave = () => {
        on = false;
        spot.classList.remove("is-on");
      };
      paper.addEventListener("pointermove", move, { passive: true });
      paper.addEventListener("pointerleave", leave);
      return () => {
        cancelAnimationFrame(frame);
        paper.removeEventListener("pointermove", move);
        paper.removeEventListener("pointerleave", leave);
        spot.classList.remove("is-on");
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}

/*
 * Click ripple on each paper dot grid: a pointerdown starts a damped wave that travels out through the grid dots
 * on a short-lived canvas. As the wavefront passes, each dot swells, brightens, lifts and is pushed outward, then
 * settles, like a disturbed surface. Works for mouse, pen and touch; at most a few at once; removed when done.
 * Off under reduced motion and under html[data-still].
 */
function usePaperRipple() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tile = 24; // must match the .paper::before background-size
    const reach = 208; // px radius the wave travels
    const duration = 1500; // ms
    const wavelength = 46; // px between crests
    const maxRipples = 4;
    const cleanups = [...document.querySelectorAll<HTMLElement>(".paper")].map((paper) => {
      const live = new Set<() => void>();
      const down = (e: PointerEvent) => {
        if (!e.isPrimary || e.button !== 0 || document.documentElement.hasAttribute("data-still")) return;
        if (live.size >= maxRipples) live.values().next().value?.();
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const rect = paper.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const size = reach * 2;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.className = "paper-ripple";
        canvas.setAttribute("aria-hidden", "true");
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;
        canvas.style.transform = `translate3d(${cx - reach}px, ${cy - reach}px, 0)`;
        paper.append(canvas);
        ctx.scale(dpr, dpr);
        ctx.fillStyle = getComputedStyle(canvas).color;
        // Grid dots sit at x = width / 2 + k * tile and y = tile / 2 + j * tile (background at 50% 0, dot centred in its tile).
        const originX = paper.clientWidth / 2;
        // Fade like the grid's own mask (see .paper::before / .paper-night::before) so no dots land past it.
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const night = paper.classList.contains("paper-night");
        const fadeTop = (night ? 10 : 8) * rem;
        const fadeBottom = (night ? 10 : 14) * rem;
        const height = paper.clientHeight;
        const dots: { x: number; y: number; d: number; ux: number; uy: number; edge: number }[] = [];
        for (let k = Math.ceil((cx - reach - originX) / tile); originX + k * tile <= cx + reach; k++) {
          for (let j = Math.ceil((cy - reach - tile / 2) / tile); tile / 2 + j * tile <= cy + reach; j++) {
            const x = originX + k * tile - cx;
            const y = tile / 2 + j * tile - cy;
            const d = Math.hypot(x, y);
            const edge = Math.min(1, (y + cy) / fadeTop, (height - y - cy) / fadeBottom);
            if (d > reach || edge <= 0) continue;
            dots.push({ x: x + reach, y: y + reach, d, ux: d ? x / d : 0, uy: d ? y / d : 0, edge });
          }
        }
        let frame = 0;
        const start = performance.now();
        const stop = () => {
          cancelAnimationFrame(frame);
          canvas.remove();
          live.delete(stop);
        };
        const draw = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const front = reach * (1 - Math.pow(1 - p, 1.6)); // fast start, slowing as it spreads
          const fade = Math.pow(1 - p, 1.4);
          ctx.clearRect(0, 0, size, size);
          for (const dot of dots) {
            const u = dot.d - front; // < 0: behind the wavefront
            if (u > 14) continue;
            const envelope = Math.exp(-((u / (u < 0 ? 60 : 12)) ** 2));
            const h = Math.cos((u / wavelength) * Math.PI * 2) * envelope * fade / (1 + dot.d / 220);
            const strength = Math.abs(h);
            if (strength < 0.04) continue;
            const push = h * 5; // crests push outward, troughs pull in
            const radius = Math.max(0.4, 1.2 + h * 1.9);
            ctx.globalAlpha = Math.min(1, 0.2 + strength * 1.1) * dot.edge;
            ctx.beginPath();
            ctx.arc(dot.x + dot.ux * push, dot.y + dot.uy * push - h * 2.5, radius, 0, Math.PI * 2);
            ctx.fill();
          }
          frame = p < 1 ? requestAnimationFrame(draw) : 0;
          if (!frame) stop();
        };
        live.add(stop);
        frame = requestAnimationFrame(draw);
      };
      paper.addEventListener("pointerdown", down, { passive: true });
      return () => {
        paper.removeEventListener("pointerdown", down);
        live.forEach((stop) => stop());
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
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

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 16 16">
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li className="tag rounded-full bg-white/50 px-4 py-2 text-sm ring-1 ring-inset ring-ink/15" key={item}>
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
        className={"lightbox m-auto outline-none max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl bg-white/85 p-0 text-ink shadow-[0_10px_30px_-18px_rgb(16_32_46/0.45)] ring-1 ring-white/60 backdrop-blur-md backdrop:bg-ink/60 backdrop:backdrop-blur-sm " + dialogWidth}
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

/* One website project: two framed screenshots, title, place, link, summary, then features and/or stack. */
function WebProjectShowcase({ site, className }: { site: WebProject; className: string }) {
  return (
    <article className={"web-project " + className}>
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
      <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
        <span className="text-ink/70">{site.place}</span>
        {site.status && <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-medium">{site.status}</span>}
        <a className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink" href={site.url} rel="noreferrer" target="_blank">
          {site.linkLabel ?? "Visit site"} <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </p>
      <p className="mt-3 max-w-[65ch] text-ink/70">{site.summary}</p>
      {site.features && (
        <p className="mt-4 max-w-[65ch] text-sm text-ink/70">
          <span className="font-medium text-ink">Features: </span>
          {site.features.join(", ")}
        </p>
      )}
      {site.stack && (
        <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
          <p className="text-sm text-ink/70 sm:pt-2">Stack</p>
          <Tags items={site.stack} />
        </div>
      )}
    </article>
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
    <div className="flex flex-col-reverse rounded-3xl bg-white/45 p-4 ring-1 ring-white/60 backdrop-blur-sm sm:p-5 md:p-6">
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
  usePlayInView();
  usePaperSpotlight();
  usePaperRipple();
  const { soundOn, toggleSound, play } = useInterestAudio();
  const [still, setStill] = useState<boolean>(false);

  /* WCAG 2.2.2: html[data-still] pauses the interest-icon loops (see index.css). */
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-still", still);
    return () => root.removeAttribute("data-still");
  }, [still]);

  return (
    <div className="flow-root min-h-screen overflow-x-clip bg-(--sky-dawn) text-ink" id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-moon">Skip to content</a>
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
        <div className="paper">
          <div aria-hidden="true" className="paper-spot" data-spot />
          {/* Hero (dawn) */}
          <section className="sky-dawn">
            <div className="relative z-[1] mx-auto max-w-[1200px] px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-10">
              <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-7">
                  <p className="hero-rise inline-flex items-start gap-2.5 rounded-2xl bg-white/60 px-4 py-2 text-sm font-medium [--d:60ms] sm:rounded-full">
                    <span aria-hidden="true" className="mt-[0.4rem] size-2 shrink-0 rounded-full bg-sea" />
                    Open to new roles and projects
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
                  <dd className="mt-1">BS Computer Science, USC, 2026<span className="block">Dean&apos;s Lister, <span className="whitespace-nowrap">GWA 1.54</span></span></dd>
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
                  <WebProjectShowcase className={index ? "mt-20 md:mt-28" : "mt-10"} key={site.title} site={site} />
                ))}
                <h3 data-reveal className="mt-20 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] md:mt-28">Ongoing projects</h3>
                <p className="mt-3 max-w-[65ch] text-ink/70">{ongoingIntro}</p>
                {ongoingProjects.map((site, index) => (
                  <WebProjectShowcase className={index ? "mt-20 md:mt-28" : "mt-10"} key={site.title} site={site} />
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
              <div className="md:sticky md:top-24 md:col-span-3 md:self-start">
                <h2 data-reveal className="section-label" id="skills-heading">Technical skills</h2>
              </div>
              <div className="grid gap-6 md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
                <SkillExplorer />
              </div>
            </div>
          </section>
        </div>

        <div aria-hidden="true" className="sky-sunset h-[28vh] min-h-[180px] md:h-[24vh]" />

        <div className="paper paper-night">
          <div aria-hidden="true" className="paper-spot" data-spot />

          {/* Education (dusk) */}
          <section aria-labelledby="education-heading" className="sky-dusk text-moon" id="education">
            <div className="relative z-[1] mx-auto grid max-w-[1200px] gap-8 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
              <div className="-mb-5 md:sticky md:top-24 md:col-span-3 md:mb-0 md:self-start">
                <h2 data-reveal className="section-label" id="education-heading">Education</h2>
                <div data-reveal className="mt-8 flex items-center gap-3 md:mt-4 md:flex-col md:items-start">
                  <img
                    alt=""
                    className="size-14 shrink-0 rounded-full bg-white p-1.5 ring-1 ring-white/12"
                    decoding="async"
                    height={154}
                    loading="lazy"
                    src="/images/usc-logo.webp"
                    width={160}
                  />
                  <p className="flex flex-col">
                    <span className="font-medium">University of San Carlos</span>
                    <span className="text-moon/72">2023 to 2026</span>
                  </p>
                </div>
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
                        {cert.proof && (
                          <Lightbox
                            buttonClassName="flex min-h-11 items-center sm:-my-3 sm:ml-3 sm:inline-block sm:min-h-0 sm:py-3 text-sm font-medium underline decoration-moon/40 underline-offset-4 hover:decoration-moon"
                            caption={cert.proof.caption}
                            dialogWidth={cert.proof.width > cert.proof.height ? "w-[min(60rem,calc(100vw-2rem))]" : "w-[min(40rem,calc(100vw-2rem))]"}
                            image={{ src: cert.proof.src, alt: cert.proof.alt, width: cert.proof.width, height: cert.proof.height }}
                            title={cert.proof.title}
                          >
                            {cert.proof.linkLabel}
                          </Lightbox>
                        )}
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
              <div className="md:sticky md:top-24 md:col-span-3 md:self-start">
                <h2 data-reveal className="section-label" id="about-heading">About</h2>
              </div>
              <div className="md:col-span-9 md:col-start-4 lg:col-span-8 lg:col-start-5">
                <p data-reveal className="text-[clamp(1.25rem,2vw,1.625rem)] font-medium leading-snug tracking-[-0.02em] text-moon">
                  I&apos;m a Computer Science graduate from the University of San Carlos.
                  I build web applications end to end: Laravel and Vue.js during my
                  300-hour internship, and Next.js with PostgreSQL on two live
                  court-booking sites. My focus is full-stack web development. I use
                  AI coding tools in my daily workflow.
                </p>
                <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {aboutFacts.map(([term, value]) => (
                    <div key={term}>
                      <dt className="text-sm text-moon/72">{term}</dt>
                      <dd className="mt-1 text-lg text-moon">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-16">
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.02em]">Beyond the screen</h3>
                      <p className="mt-1 text-sm text-moon/72">Hover or tap an icon.</p>
                    </div>
                    <button
                      aria-pressed={soundOn}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-moon/72 ring-1 ring-moon/25 transition-colors duration-200 hover:bg-white/6 hover:text-moon"
                      onClick={toggleSound}
                      type="button"
                    >
                      <svg aria-hidden="true" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} viewBox="0 0 16 16" width="16">
                        <path d="M2.5 6h2.5l3.5-3v10l-3.5-3H2.5Z" />
                        {soundOn ? <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.5a6 6 0 0 1 0 9" /> : <path d="m11 6 3.5 4M14.5 6 11 10" />}
                      </svg>
                      Sound
                    </button>
                  </div>
                  <div data-play data-reveal className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                    {interests.map((interest) => (
                      <Interest interest={interest} key={interest.title} onPlay={play} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact (deep night) */}
          <section aria-labelledby="contact-heading" className="sky-deep text-moon" id="contact">
            <div className="relative z-[1] mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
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
                  <span className="block">Open to new roles and projects</span>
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
        </div>
      </main>
    </div>
  );
}
