import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import PROJECTS from "../../data/projects.js";
import "./Projects.css";

// Rotating accent per card — stays inside the purple family so it reads as
// "one palette, subtle variation" rather than a rainbow of unrelated hues.
const CARD_ACCENTS = ["#9370f8", "#7c8ef8", "#c07ef0"];

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-inner">
        <span className="eyebrow">Projects</span>
        <h2 className="projects-heading">Things I'm building</h2>

        {PROJECTS.length === 0 ? (
          <p className="projects-empty">
            Nothing polished enough to show here yet — but the code is
            public. Check GitHub for what I'm actually working on.
          </p>
        ) : (
          <div className="projects-grid">
            {PROJECTS.slice(0, 3).map((project, i) => (
              <motion.a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="project-card"
                style={{ "--card-accent": CARD_ACCENTS[i % CARD_ACCENTS.length] }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-meta">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        <a
          className="projects-view-all"
          href="https://github.com/itz-amine"
          target="_blank"
          rel="noreferrer"
        >
          View All Projects <FiArrowUpRight />
        </a>
      </div>
    </section>
  );
}
