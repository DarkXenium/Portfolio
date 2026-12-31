import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import SunlitWall from "./SunlitWall";
import "./landing.scss";

export default function Landing() {
  const sectionRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  useEffect(() => {
    const onReset = () => setPointer({ x: 0, y: 0 });
    window.addEventListener("mouseleave", onReset);
    return () => window.removeEventListener("mouseleave", onReset);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="sunlit-landing"
      id="landing"
      onMouseMove={handleMouseMove}
    >
      {/* Full-bleed sunlit window & swaying botanical leaf shadows */}
      <SunlitWall hour={14.5} preset="window" pointer={pointer} />

      <div className="sunlit-stage">
        {/* Left Editorial Column */}
        <motion.div
          className="sunlit-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sunlit-brand">
            <span className="brand-orb" aria-hidden="true" />
            <span className="brand-name">Avinash Kumar</span>
          </div>

          <h1 className="sunlit-headline">
            Software crafted
            <br />
            with quiet rigor.
          </h1>

          <p className="sunlit-subtitle">
            I&apos;m Avinash — a Software Engineer at Thomson Reuters building
            resilient distributed backends and calm, tactile web experiences.
          </p>

          <div className="sunlit-actions">
            <a href="#projects" className="sunlit-cta">
              Explore my work
            </a>
            <a href="#intro" className="sunlit-link">
              Resume &amp; about ↓
            </a>
          </div>
        </motion.div>

        {/* Right Balanced Frosted Index Card */}
        <motion.aside
          className="sunlit-index-card"
          aria-label="Quick profile and navigation"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="index-meta">
            <div className="meta-row">
              <span className="meta-label">Role</span>
              <span className="meta-val">SWE I &bull; Thomson Reuters</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Based in</span>
              <span className="meta-val">Bengaluru, IN</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Stack</span>
              <span className="meta-val">.NET &bull; C# &bull; React &bull; SQL</span>
            </div>
          </div>

          <div className="index-divider" />

          <nav className="index-links" aria-label="Section shortcuts">
            <a href="#projects" className="index-link">
              <span>Projects</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#experience" className="index-link">
              <span>Experience</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#progress" className="index-link">
              <span>Skills</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className="index-link">
              <span>Contact</span>
              <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </motion.aside>
      </div>
    </section>
  );
}
