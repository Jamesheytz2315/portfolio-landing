import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const rows = ["up2", "up1", "level", "down1", "down2"];
const columns = ["L2", "L1", "C", "R1", "R2"]; // left and right as seen on screen
const poses = rows.flatMap((row) => columns.map((column) => `${row}-${column}`));
const front = 12; // level-C, looking straight ahead
const source = (pose: number) => `/images/portrait/${poses[pose]}.webp`;

/* The head only follows a mouse or trackpad, and never under reduced motion. */
const followQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(followQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const canFollow = () => window.matchMedia(followQuery).matches;

/* Where the cursor sits between the face (0) and the edge of the screen on that side (-2 or 2). */
const aim = (distance: number, room: number, reach: number) =>
  Math.max(-2, Math.min(2, (2 * distance) / Math.max(1, Math.min(reach, room * 0.85))));

/*
 * Hero portrait. The head turns towards the cursor by crossfading between 25 stacked photos that share the same
 * shoulders. The front photo is the only one phones, reduced motion and the first paint ever load.
 */
export default function Portrait({ name, paused }: { name: string; paused: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const follow = useSyncExternalStore(subscribe, canFollow);
  const [pageLoaded, setPageLoaded] = useState(false);
  const stacked = follow && pageLoaded;

  useEffect(() => {
    const done = () => setPageLoaded(true);
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  useEffect(() => {
    const element = box.current;
    if (!element || !stacked || paused) return;
    const photos = [...element.querySelectorAll("img")];
    const weights = photos.map((_, index) => Number(index === front));
    const gaze = { x: 0, y: 0 };
    let cursor: { x: number; y: number } | null = null;
    let pose = front;
    let frame = 0;
    let last = 0;
    let cancelled = false;

    const show = () => {
      photos.forEach((photo, index) => {
        photo.style.opacity = String(weights[index]);
      });
    };

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50);
      last = now;
      const target = { x: 0, y: 0 };
      if (cursor) {
        const { left, top, width, height } = element.getBoundingClientRect();
        const x = cursor.x - (left + width * 0.5);
        const y = cursor.y - (top + height * 0.38);
        target.x = aim(x, x < 0 ? left + width * 0.5 : window.innerWidth - left - width * 0.5, width * 0.9);
        target.y = aim(y, y < 0 ? top + height * 0.38 : window.innerHeight - top - height * 0.38, height * 0.5);
      }
      const turn = 1 - Math.exp(-elapsed / 110);
      gaze.x += (target.x - gaze.x) * turn;
      gaze.y += (target.y - gaze.y) * turn;

      // Change pose only once the gaze is clearly past the halfway point, so the head never flickers between two.
      let column = pose % 5;
      let row = Math.floor(pose / 5);
      if (Math.abs(gaze.x + 2 - column) > 0.6) column = Math.round(gaze.x + 2);
      if (Math.abs(gaze.y + 2 - row) > 0.6) row = Math.round(gaze.y + 2);
      pose = row * 5 + column;

      // The weights always add up to 1, so the portrait never turns see-through mid-fade.
      const keep = Math.exp(-elapsed / 55);
      let others = 0;
      weights.forEach((weight, index) => {
        if (index === pose) return;
        weights[index] = weight * keep < 0.01 ? 0 : weight * keep;
        others += weights[index];
      });
      weights[pose] = 1 - others;
      show();

      const settled = others === 0 && Math.hypot(target.x - gaze.x, target.y - gaze.y) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || element.getBoundingClientRect().bottom < 0) return;
      cursor = { x: event.clientX, y: event.clientY };
      wake();
    };
    const onLeave = () => {
      cursor = null;
      wake();
    };

    // Start only when every photo is ready. If one fails to load, the front portrait simply stays.
    Promise.all(photos.map((photo) => photo.decode())).then(
      () => {
        if (cancelled) return;
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      },
      () => undefined,
    );

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      weights.fill(0);
      weights[front] = 1;
      show(); // back to the front portrait
    };
  }, [stacked, paused]);

  return (
    <div className="portrait" data-paused={paused || undefined} ref={box}>
      {poses.map((id, pose) =>
        pose === front ? (
          <img
            alt={`Portrait of ${name}`}
            decoding="async"
            fetchPriority="high"
            height={1000}
            key={id}
            src={source(front)}
            width={800}
          />
        ) : (
          stacked && (
            <img alt="" decoding="async" fetchPriority="low" height={1000} key={id} src={source(pose)} style={{ opacity: 0 }} width={800} />
          )
        ),
      )}
    </div>
  );
}
