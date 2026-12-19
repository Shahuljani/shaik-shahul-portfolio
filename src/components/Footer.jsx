import { ArrowUp, Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/resumeData";

const ICONS = {
  linkedin: Linkedin,
  github: Github,
  mail: Mail,
  phone: Phone,
};

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-identity">
          <p className="footer-name">{PROFILE.name}</p>
          <p className="footer-location">{PROFILE.location}</p>
        </div>

        <ul className="social-links" aria-label="Social and contact links">
          {PROFILE.socials.map((item) => {
            const Icon = ICONS[item.type];
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                >
                  {Icon && <Icon size={16} strokeWidth={1.8} aria-hidden="true" />}
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {PROFILE.name}</p>
        <a href="#top" className="back-to-top">
          <span>Back to top</span>
          <ArrowUp size={14} strokeWidth={1.9} />
        </a>
      </div>
    </footer>
  );
}
