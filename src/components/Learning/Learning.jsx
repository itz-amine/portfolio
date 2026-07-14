import { motion } from "framer-motion";
import "./Learning.css";

// EDIT ME: replace with the technologies you're actually currently learning.
// This list is intentionally a plain array so it's easy to keep honest and
// up to date as your skills change.
const LEARNING = [
  "Networking",
  "Cybersecurity ",
  "React",
  "Game Development",
  "Digital Art",
];

export default function Learning() {
  return (
    <section id="learning" className="section learning">
      <div className="section-inner">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Learning
        </motion.span>

        <motion.h2
          className="learning-heading"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          Work in progress
        </motion.h2>

        <ul className="learning-list">
          {LEARNING.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
