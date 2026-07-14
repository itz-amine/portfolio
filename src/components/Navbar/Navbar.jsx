import { useEffect, useRef, useState } from "react";
import { FiGithub, FiInstagram, FiMail } from "react-icons/fi";
import { SiTiktok, SiReddit } from "react-icons/si";
import Terminal from "../Terminal/Terminal.jsx";
import "./Navbar.css";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Learning", href: "#learning" },
  { label: "Projects", href: "#projects" },
];

// Secret unlock: click the logo this many times within the window below.
const SECRET_CLICK_COUNT = 5;
const SECRET_CLICK_WINDOW_MS = 1500;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const clickTimestamps = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = (e) => {
    e.preventDefault();

    // Track rapid clicks for the secret terminal, independent of the
    // normal scroll-to-top behavior below.
    const now = Date.now();
    clickTimestamps.current = [
      ...clickTimestamps.current.filter((t) => now - t < SECRET_CLICK_WINDOW_MS),
      now,
    ];

    if (clickTimestamps.current.length >= SECRET_CLICK_COUNT) {
      clickTimestamps.current = [];
      setTerminalOpen(true);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar-inner">
        <a
          href="#hero"
          className="navbar-logo"
          onClick={handleLogoClick}
          title="itz_amine"
        >
          itz_amine
        </a>

        <nav className="navbar-links">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-icons">
          <a
            href="https://github.com/itz-amine"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://instagram.com/itz_amine1"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FiInstagram />
          </a>
          <a
            href="https://tiktok.com/@itz_.amine1"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <SiTiktok />
          </a>
          <a
            href="https://www.reddit.com/user/itz_amine1/"
            target="_blank"
            rel="noreferrer"
            aria-label="Reddit"
          >
            <SiReddit />
          </a>

          <a
            href="mailto:med.amin323@gmail.com"
            className="navbar-cta"
            aria-label="Email me"
          >
            <FiMail />
            <span>Say Hi</span>
          </a>
        </div>
      </div>

      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </header>
  );
}
