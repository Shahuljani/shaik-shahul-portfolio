import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PATHWAY_FILTERS, PATHWAY_ITEMS } from "../data/resumeData";

export default function Pathway() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleIds, setVisibleIds] = useState(() => new Set());
  const listRef = useRef(null);

  const items =
    activeFilter === "all"
      ? PATHWAY_ITEMS
      : PATHWAY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (["education", "projects", "certifications", "experience"].includes(hash)) {
        setActiveFilter("all");
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const el = listRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.55;
      const raw = (viewportMid - rect.top) / Math.max(rect.height, 1);
      setScrollProgress(Math.min(1, Math.max(0, raw)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [activeFilter]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".pathway-item[data-id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-id");
            if (id) {
              setVisibleIds((prev) => {
                if (prev.has(id)) return prev;
                const next = new Set(prev);
                next.add(id);
                return next;
              });
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <section className="pathway-section" id="pathway" aria-label="Career and Education Pathway">
      <div className="section-header">
        <p className="section-kicker">SEQUENCE // CAREER PATHWAY</p>
        <h2 className="section-heading">
          From foundation to production AI systems — without the noise.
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
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pathway-track-wrap" ref={listRef}>
        <div className="pathway-progress-track" aria-hidden="true">
          <div
            className="pathway-progress-fill"
            style={{ transform: `scaleY(${scrollProgress})` }}
          />
        </div>

        <ol className="pathway-list">
          {items.map((item) => {
            const isVisible = visibleIds.has(item.id);
            return (
              <li
                key={item.id}
                id={item.anchor}
                data-id={item.id}
                className={`pathway-item${isVisible ? " is-visible" : ""}${
                  item.live ? " is-live" : ""
                }`}
              >
                <div className="pathway-date">{item.date}</div>

                <div className="pathway-node-col" aria-hidden="true">
                  <span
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

                  {item.bullets && (
                    <ul className="pathway-bullets">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx}>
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
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
