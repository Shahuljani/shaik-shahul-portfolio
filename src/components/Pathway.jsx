import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PATHWAY_FILTERS, PATHWAY_ITEMS } from "../data/resumeData";

export default function Pathway() {
  const [activeFilter, setActiveFilter] = useState("all");
  const listRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 70%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const items =
    activeFilter === "all"
      ? PATHWAY_ITEMS
      : PATHWAY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (
        [
          "education",
          "projects",
          "certifications",
          "experience",
          "mana-college-guide",
          "drug-discovery",
          "skinora-ai",
        ].includes(hash)
      ) {
        setActiveFilter("all");
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <section className="pathway-section" id="pathway" aria-label="Career and Education Pathway">
      <div className="section-header">
        <p className="section-kicker">SEQUENCE // CAREER PATHWAY</p>
        <h2 className="section-heading">
          From foundation to production AI systems — told sequentially.
        </h2>

        <div className="pathway-tabs" role="tablist" aria-label="Filter pathway milestones">
          {PATHWAY_FILTERS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`pathway-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeTabUnderline"
                    className="pathway-tab-line"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pathway-track-wrap" ref={listRef}>
        <div className="pathway-progress-track" aria-hidden="true">
          <motion.div className="pathway-progress-fill" style={{ scaleY }} />
        </div>

        <ol className="pathway-list">
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.li
                key={item.id}
                id={item.anchor || item.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`pathway-item${item.live ? " is-live" : ""}`}
              >
                <div className="pathway-date">{item.date}</div>

                <div className="pathway-node-col" aria-hidden="true">
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className={`pathway-dot${item.accent ? " is-accent" : ""}${
                      item.live ? " is-live" : ""
                    }`}
                  />
                </div>

                <div className="pathway-body">
                  <p className="pathway-stage">{item.stage}</p>

                  <div className="pathway-title-row">
                    <h3 className="pathway-title">{item.title}</h3>
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-repo-link"
                      >
                        <span>Source</span>
                        <ArrowUpRight size={14} strokeWidth={2} />
                      </a>
                    )}
                  </div>

                  {item.subtitle && <p className="pathway-subtitle">{item.subtitle}</p>}
                  {item.stack && <p className="pathway-stack">{item.stack}</p>}
                  {item.description && <p className="pathway-desc">{item.description}</p>}

                  {item.image && (
                    <motion.div
                      className="pathway-media-strip"
                      initial={{ opacity: 0, scale: 0.98 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <img src={item.image} alt={item.imageAlt} className="pathway-media-img" />
                      <div className="pathway-media-fade" aria-hidden="true" />
                    </motion.div>
                  )}

                  {item.bullets && (
                    <ul className="pathway-bullets">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>
                          {bullet.lead && <strong>{bullet.lead} — </strong>}
                          <span>{bullet.text}</span>
                          {bullet.highlight && (
                            <span className="metric-tag">{bullet.highlight}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  );
}
