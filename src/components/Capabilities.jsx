import { CAPABILITIES } from "../data/resumeData";

export default function Capabilities() {
  return (
    <section className="capabilities-section" id="skills" aria-label="Technical Capabilities">
      <div className="section-header">
        <p className="section-kicker">STACK // CAPABILITIES</p>
        <h2 className="section-heading">Languages, frameworks, infrastructure &amp; AI tools.</h2>
      </div>

      <dl className="spec-list">
        {CAPABILITIES.map((row) => (
          <div key={row.label} className="spec-row">
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
