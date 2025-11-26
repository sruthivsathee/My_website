import styles from "./HeroSection.module.css";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }} // start animation
      animate={{ opacity: 1, y: 0 }} // end animation
      exit={{ opacity: 0, y: -20 }} // when leaving page
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={styles.heroContainer}>
        <div className={styles.textContent}>
          <h1 className={styles.title}>Hi, I'm Sruthi !</h1>
          <h2 className={styles.subtitle}>Frontend Developer</h2>

          <p className={styles.description}>
            I build clean, modern, and responsive user interfaces using React.
          </p>

          <a href="#projects" className={styles.button}>
            View My Work
          </a>
        </div>

        <div className={styles.circleDecoration}></div>
      </div>
      <div className={styles.bubbles}>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </motion.section>
  );
}
