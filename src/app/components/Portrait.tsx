import { useEffect, useRef } from "react";
import {
  m,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import portrait from "../../assets/mughees.png";
import { profile } from "../data/portfolio";
import { useMotionPreferences } from "./MotionPreferences";

const fineHover = "(hover: hover) and (pointer: fine)";
const spring = { stiffness: 140, damping: 20, mass: 0.7 };
/** After this long without cursor movement, the card drifts on its own again. */
const idleAfterMs = 2200;

// A layered 3D card that moves through time as well as space ("4D").
// Space: it turns toward the cursor anywhere on the page, with layers at
// different depths (halo and outline behind, badge and caption in front).
// Time: when the cursor rests (and always on touch screens) it drifts along a
// slow looping path, floats, and moves toward and away from the viewer, while a
// holographic sheen slides across the photo with the angle.
export function Portrait({ paused }: { paused: boolean }) {
  const preferences = useMotionPreferences();
  const disabled = preferences.disabled || paused;
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerX = useSpring(0, spring);
  const pointerY = useSpring(0, spring);
  const floatY = useMotionValue(0);
  const depth = useMotionValue(0);
  const lastPointerMove = useRef(Number.NEGATIVE_INFINITY);
  /** Where the cursor last pointed the card; the idle drift circles around it. */
  const aim = useRef({ x: 0, y: 0 });
  const inView = useRef(true);

  const rotateX = useTransform(pointerY, [-1, 1], [14, -14]);
  const rotateY = useTransform(pointerX, [-1, 1], [-16, 16]);
  const photoX = useTransform(pointerX, [-1, 1], [-14, 14]);
  const photoY = useTransform(pointerY, [-1, 1], [-12, 12]);
  const haloX = useTransform(pointerX, [-1, 1], [26, -26]);
  const haloY = useTransform(pointerY, [-1, 1], [20, -20]);
  const outlineX = useTransform(pointerX, [-1, 1], [14, -14]);
  const outlineY = useTransform(pointerY, [-1, 1], [10, -10]);
  const lightX = useTransform(pointerX, [-1, 1], [10, 90]);
  const lightY = useTransform(pointerY, [-1, 1], [5, 95]);
  const shadowX = useTransform(pointerX, [-1, 1], [26, -26]);
  const shadowY = useTransform(pointerY, [-1, 1], [40, 12]);
  const light = useMotionTemplate`radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255, 255, 255, 0.28), rgba(196, 182, 255, 0.1) 32%, transparent 62%)`;
  const shadow = useMotionTemplate`${shadowX}px ${shadowY}px 70px #00000066, 0 0 44px #8873d51a`;
  const holoX = useTransform(pointerX, [-1, 1], [0, 100]);
  const holoY = useTransform(pointerY, [-1, 1], [0, 100]);
  const holoPosition = useMotionTemplate`${holoX}% ${holoY}%`;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // The time dimension: a slow Lissajous drift, a float and a depth "breath".
  useAnimationFrame((time) => {
    if (disabled || !inView.current) return;
    floatY.set(Math.sin(time / 1900) * 7);
    depth.set(Math.sin(time / 2600 + 0.8) * 22);
    if (performance.now() - lastPointerMove.current < idleAfterMs) return;
    // Full drift with no cursor; a smaller drift around a resting cursor.
    const resting = aim.current.x !== 0 || aim.current.y !== 0;
    const amount = resting ? 0.3 : 0.6;
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    pointerX.set(clamp(aim.current.x + Math.sin(time / 2700) * amount));
    pointerY.set(clamp(aim.current.y + Math.sin(time / 3900 + 1.2) * amount * 0.75));
  });

  useEffect(() => {
    if (disabled) {
      pointerX.jump(0);
      pointerY.jump(0);
      floatY.jump(0);
      depth.jump(0);
      return;
    }
    const media = window.matchMedia(fineHover);
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));

    function follow(event: PointerEvent) {
      const stage = stageRef.current;
      if (!stage || event.pointerType !== "mouse" || !media.matches) return;
      lastPointerMove.current = performance.now();
      const bounds = stage.getBoundingClientRect();
      // Skip the work while the hero is scrolled out of view.
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      // Full tilt is reached about half a screen away from the portrait.
      aim.current = {
        x: clamp((event.clientX - centerX) / (window.innerWidth * 0.45)),
        y: clamp((event.clientY - centerY) / (window.innerHeight * 0.45)),
      };
      pointerX.set(aim.current.x);
      pointerY.set(aim.current.y);
    }

    // Leaving the window hands the card back to the idle drift.
    function reset(event?: PointerEvent) {
      if (event && event.relatedTarget) return;
      aim.current = { x: 0, y: 0 };
      lastPointerMove.current = Number.NEGATIVE_INFINITY;
    }
    const resetOnBlur = () => reset();

    window.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", resetOnBlur);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", resetOnBlur);
    };
  }, [disabled, pointerX, pointerY, floatY, depth]);

  return (
    <div
      ref={stageRef}
      className="portrait-stage"
      data-interactive={!disabled}
    >
      <m.div
        className="portrait-halo"
        style={{ x: disabled ? 0 : haloX, y: disabled ? 0 : haloY }}
        aria-hidden="true"
      />
      <m.div
        className="portrait-outline"
        style={{ rotate: 4, x: disabled ? 0 : outlineX, y: disabled ? 0 : outlineY }}
        aria-hidden="true"
      />
      <m.div
        className="portrait-card"
        style={{
          rotateX: disabled ? 0 : rotateX,
          rotateY: disabled ? 0 : rotateY,
          y: disabled ? 0 : floatY,
          z: disabled ? 0 : depth,
          boxShadow: disabled ? undefined : shadow,
        }}
      >
        <div className="portrait-photo-wrap">
          <m.img
            className="portrait-photo"
            src={portrait}
            alt={`${profile.name}, AI/ML engineer`}
            width={1122}
            height={1402}
            loading="eager"
            decoding="async"
            draggable={false}
            style={{ x: disabled ? 0 : photoX, y: disabled ? 0 : photoY }}
          />
          <div className="portrait-shade" aria-hidden="true" />
          <m.div
            className="portrait-holo"
            style={{ backgroundPosition: holoPosition }}
            aria-hidden="true"
          />
          <m.div
            className="portrait-light"
            style={{ background: light }}
            aria-hidden="true"
          />
        </div>
        <div className="portrait-caption" aria-hidden="true">
          <span className="portrait-caption-line" />
          <span>Curiosity. Code. Intelligence.</span>
        </div>
        <div className="portrait-badge" aria-hidden="true">
          <span className="status-dot" />
          <span>{profile.role}</span>
        </div>
      </m.div>
    </div>
  );
}
