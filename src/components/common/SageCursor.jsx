import { useEffect, useRef, useState } from "react";
import "./sageCursor.scss";

const ARROW_PATH =
  "M 5 3.5 C 5 2 6.8 1.2 8 2.2 L 24.5 16 C 25.8 17.1 25.2 19.3 23.5 19.5 L 15.8 20.5 L 11 26.8 C 9.8 28.4 7.3 27.6 7.3 25.6 L 5 3.5 Z";

const HAND_PATH =
  "M 11 2.5 C 12.7 2.5 14 3.8 14 5.5 L 14 12.5 C 14.5 11.7 15.5 11.2 16.5 11.2 C 17.8 11.2 18.8 12 19.2 13.1 C 19.7 12.5 20.5 12.2 21.4 12.2 C 22.9 12.2 24.1 13.3 24.3 14.7 C 24.8 14.3 25.5 14.1 26.2 14.1 C 27.9 14.1 29.2 15.5 29.2 17.3 L 29.2 21.2 C 29.2 27.2 24.8 31.2 18.8 31.2 C 13.3 31.2 9.4 28.2 6.4 23.4 L 3.8 19.4 C 2.9 18 3.3 16 4.7 15.1 C 6.1 14.2 8 14.6 8.9 16 L 10.1 17.8 L 10.1 5.5 C 10.1 3.8 11 2.5 11 2.5 Z";

export default function SageCursor() {
  const cursorRef = useRef(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only activate on desktop / fine-pointer devices
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    document.documentElement.classList.add("sage-cursor-active");

    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setIsVisible(true);

      const target = document.elementFromPoint(e.clientX, e.clientY);
      const clickable = Boolean(
        target &&
          target.closest(
            'a, button, [role="button"], input, textarea, select, [onclick], .primary-btn, .arrow, .hamburger, .card, .item, .send-email-button'
          )
      );
      setIsPointer(clickable);
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.documentElement.classList.remove("sage-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const activePath = isPointer ? HAND_PATH : ARROW_PATH;
  const clipId = isPointer ? "sage-hand-clip" : "sage-arrow-clip";
  const viewBox = isPointer ? "0 0 34 34" : "0 0 30 32";
  const offsetX = isPointer ? -11 : -5;
  const offsetY = isPointer ? -3 : -2;

  return (
    <div
      ref={cursorRef}
      className={`sage-cursor ${isVisible ? "visible" : ""} ${isPointer ? "is-pointer" : ""} ${isPressed ? "is-pressed" : ""}`}
      aria-hidden="true"
    >
      <svg
        className="sage-cursor-svg"
        width={isPointer ? 34 : 30}
        height={isPointer ? 34 : 32}
        viewBox={viewBox}
        style={{ marginLeft: offsetX, marginTop: offsetY }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={activePath} />
          </clipPath>

          <filter id="sage-aurora-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.4" />
          </filter>

          <linearGradient id="sage-extrude-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D2C1F" />
            <stop offset="100%" stopColor="#324634" />
          </linearGradient>

          <linearGradient id="sage-base-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#263A2B" />
            <stop offset="50%" stopColor="#354B34" />
            <stop offset="100%" stopColor="#2D4231" />
          </linearGradient>
        </defs>

        {/* 3D Extruded Bevel Depth Layer */}
        <path
          d={activePath}
          transform="translate(-2.4, 2.2)"
          fill="url(#sage-extrude-grad)"
        />
        <path
          d={activePath}
          transform="translate(-1.2, 1.1)"
          fill="#263829"
        />

        {/* Animated Iridescent Sage Aurora Face */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="-6" y="-6" width="46" height="46" fill="url(#sage-base-grad)" />

          <g filter="url(#sage-aurora-blur)">
            <ellipse className="aurora-blob blob-1" cx="14" cy="14" rx="11" ry="8" fill="#8CC096" />
            <ellipse className="aurora-blob blob-2" cx="18" cy="20" rx="9" ry="7" fill="#D2D7B4" />
            <ellipse className="aurora-blob blob-3" cx="10" cy="10" rx="8" ry="6" fill="#F4F6E6" />
            <ellipse className="aurora-blob blob-4" cx="20" cy="11" rx="9" ry="7" fill="#639073" />
          </g>
        </g>

        {/* Subtle glossy rim highlight */}
        <path
          d={activePath}
          fill="none"
          stroke="rgba(244, 246, 230, 0.45)"
          strokeWidth="0.65"
        />
      </svg>
    </div>
  );
}
