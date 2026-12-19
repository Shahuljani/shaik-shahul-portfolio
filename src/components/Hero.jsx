import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import heroConvocation from "../assets/hero-convocation.jpg";
import { PROFILE } from "../data/resumeData";

const WORDS = PROFILE.headline.split(" ");

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section ref={heroRef} className="hero" aria-label="Introduction">
      <motion.img
        src={heroConvocation}
        alt="Back-view convocation photograph of Shaik Shahul in black academic gown with teal and gold hood facing a sunlit modern campus"
        className="hero-image"
        style={{ scale: imageScale, y: imageY }}
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-scanline" aria-hidden="true" />

      <motion.div className="hero-content" style={{ opacity: contentOpacity }}>
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow-pulse" aria-hidden="true" />
          {PROFILE.eyebrow}
        </motion.p>

        <h1 className="hero-title" aria-label={PROFILE.headline}>
          {WORDS.map((word, idx) => (
            <span key={idx} className="hero-word-mask">
              <motion.span
                className="hero-word"
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-summary"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          {PROFILE.summary}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.58 }}
        >
          <motion.a
            href="#career-reel"
            className="cta-primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Play size={14} fill="currentColor" strokeWidth={2} />
            <span>Watch Career Reel</span>
          </motion.a>

          <a href="#pathway" className="cta-secondary">
            <span>Walk Pathway</span>
            <ArrowDown size={15} strokeWidth={2} />
          </a>

          <a
            href="https://github.com/Shahuljani"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary"
          >
            <span>GitHub</span>
            <ArrowUpRight size={15} strokeWidth={1.9} />
          </a>
        </motion.div>

        <div className="hero-ticker-wrap" aria-label="Career highlights ticker">
          <div className="hero-ticker-track">
            {[...PROFILE.telemetry, ...PROFILE.telemetry].map((item, i) => (
              <span key={i} className="hero-ticker-item">
                <span className="ticker-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
