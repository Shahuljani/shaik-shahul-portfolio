import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Pause, Play } from "lucide-react";
import { CAREER_CHAPTERS } from "../data/resumeData";

const CHAPTER_DURATION_MS = 5200;

export default function CareerReel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAREER_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const chapter = CAREER_CHAPTERS[activeIdx];

  return (
    <section className="reel-section" id="career-reel" aria-label="Animated Career Reel">
      <div className="reel-top-row">
        <div>
          <p className="section-kicker">CINEMA STUDIO // CAREER REEL</p>
          <h2 className="section-heading">Every milestone in motion.</h2>
        </div>

        <button
          type="button"
          className="reel-toggle-btn"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Pause career reel" : "Play career reel"}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
          <span>{isPlaying ? "Auto-Playing" : "Paused"}</span>
        </button>
      </div>

      {/* Borderless Full-Bleed Animated Visual Stage */}
      <div className="reel-stage">
        <div className="reel-visual-frame">
          <AnimatePresence mode="wait">
            <motion.img
              key={chapter.id}
              src={chapter.image}
              alt={chapter.alt}
              className="reel-visual-img"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
          <div className="reel-visual-overlay" aria-hidden="true" />
          <div className="reel-scan-beam" aria-hidden="true" />

          <div className="reel-hud-top">
            <span className="reel-frame-badge">
              FRAME {chapter.index} / 0{CAREER_CHAPTERS.length}
            </span>
            <span className="reel-period-badge">{chapter.period}</span>
          </div>
        </div>

        <div className="reel-story-panel">
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="reel-story-inner"
            >
              <p className="reel-tag">{chapter.tag}</p>
              <h3 className="reel-title">{chapter.title}</h3>
              <p className="reel-subtitle">{chapter.subtitle}</p>
              <p className="reel-desc">{chapter.description}</p>

              <div className="reel-metric-row">
                <div>
                  <span className="reel-metric-val">{chapter.metricValue}</span>
                  <span className="reel-metric-lbl">{chapter.metricLabel}</span>
                </div>

                <a href={chapter.anchor} className="reel-jump-link">
                  <span>Inspect in Pathway</span>
                  <ArrowDownRight size={15} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Borderless Chapter Scrubber */}
      <div className="reel-scrubber" role="tablist" aria-label="Career chapters">
        {CAREER_CHAPTERS.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`reel-chapter-btn${active ? " is-active" : ""}`}
              onClick={() => {
                setActiveIdx(idx);
                setIsPlaying(false);
              }}
            >
              <div className="reel-chapter-bar">
                {active && (
                  <motion.span
                    key={`${item.id}-${isPlaying ? "play" : "static"}`}
                    className="reel-chapter-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: isPlaying ? CHAPTER_DURATION_MS / 1000 : 0.35,
                      ease: "linear",
                    }}
                  />
                )}
              </div>
              <span className="reel-chapter-idx">{item.index}</span>
              <span className="reel-chapter-name">{item.tag}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
