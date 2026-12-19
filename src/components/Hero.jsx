import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroConvocation from "../assets/hero-convocation.jpg";
import { PROFILE } from "../data/resumeData";

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <img
        src={heroConvocation}
        alt="Back-view convocation photograph of Shaik Shahul in black academic gown with teal and gold hood facing a sunlit modern campus"
        className="hero-image"
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="eyebrow-pulse" aria-hidden="true" />
          {PROFILE.eyebrow}
        </p>

        <h1 className="hero-title">{PROFILE.headline}</h1>

        <p className="hero-summary">{PROFILE.summary}</p>

        <div className="hero-actions">
          <a href="#pathway" className="cta-primary">
            <span>Explore Pathway</span>
            <ArrowDown size={16} strokeWidth={2.2} />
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
        </div>
      </div>
    </section>
  );
}
