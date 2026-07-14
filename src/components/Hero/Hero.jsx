import { motion } from "framer-motion";
import ParticlePortrait from "./ParticlePortrait.jsx";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero section">
      <div className="hero-inner section-inner">
        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <ParticlePortrait imageSrc="/profile.png" />
        </motion.div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="hero-title">
            Hi, I&apos;m Amine<span className="hero-cursor">|</span>
          </h1>
          <p className="hero-subtitle">Computer Science Student.</p>
        </motion.div>
      </div>
    </section>
  );
}
