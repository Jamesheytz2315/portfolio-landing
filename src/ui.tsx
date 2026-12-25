import { useEffect, useRef, useState, type ReactNode } from "react";

export function ExternalLink({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* Section heading that rises out of its own mask when it scrolls into view. */
export function Title({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 className={"title " + className} data-reveal="rise" id={id}>
      <span>{children}</span>
    </h2>
  );
}

/* A figure that counts up once when it comes into view. Screen readers only get the final value. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(value);
    const unit = value.replace(/^[\d.]+/, "");
    const decimals = value.split(".")[1]?.replace(/\D/g, "").length ?? 0;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, Math.max(0, now - start) / 1600);
          setShown((target * (1 - (1 - progress) ** 4)).toFixed(decimals) + unit);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  return (
    <span className={className} ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
