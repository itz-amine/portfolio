import { motion } from "framer-motion";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-inner about-inner">
        <motion.img
          src="/profile-small.png"
          alt="Portrait of Amine"
          className="about-portrait"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">About</span>
          <p className="about-text">
            I&apos;m a Tunisian computer science student preparing for my
            baccalaureate. I&apos;m passionate about{" "}
            <span className="accent-text">cybersecurity</span>,{" "}
            <span className="accent-text">Linux</span>,{" "}
            <span className="accent-text">networking</span>, and building
            modern web applications and video games. I&apos;m continuously
            learning and creating projects to improve my skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
