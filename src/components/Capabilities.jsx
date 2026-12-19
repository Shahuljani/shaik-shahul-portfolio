import { motion } from "framer-motion";
import { CAPABILITIES, MARQUEE_STACK } from "../data/resumeData";

export default function Capabilities() {
  return (
    <section className="capabilities-section" id="skills" aria-label="Technical Capabilities">
      <div className="section-header">
        <p className="section-kicker">STACK // CAPABILITIES</p>
        <h2 className="section-heading">Languages, frameworks, infrastructure &amp; AI tools.</h2>
      </div>

      {/* Seamless Kinetic Marquee */}
      <div className="marquee-shell" aria-label="Core technology stack marquee">
        <div className="marquee-track">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
            <span key={idx} className="marquee-item">
              <span className="marquee-dot" aria-hidden="true" />
              {tech}
            </span>
          ))}
        </div>
      </div>

      <dl className="spec-list">
        {CAPABILITIES.map((row, idx) => (
          <motion.div
            key={row.label}
            className="spec-row"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: idx * 0.03 }}
          >
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
