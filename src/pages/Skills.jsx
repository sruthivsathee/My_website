import styles from "./Skills.module.css";
import { motion } from "framer-motion";
import {
  Code2,
  Braces,
  Monitor,
  Figma,
  Layers,
  Rocket
} from "lucide-react";

export default function Skills() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}      // start animation
      animate={{ opacity: 1, y: 0 }}       // end animation
      exit={{ opacity: 0, y: -20 }}        // when leaving page
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="skills" className={styles.skillsSection}>

      {/* Header */}
      <div className={styles.header}>
        <p className={styles.small}>My Abilities</p>
        <h2 className={styles.title}>SKILLS & EXPERTISE</h2>
      </div>

      {/* Skills Grid */}
      <div className={styles.grid}>

        <div className={styles.card}>
          <Code2 className={styles.icon} />
          <h3>JavaScript</h3>
          <p>Core language expertise with ES6+</p>
        </div>

        <div className={styles.card}>
          <Braces className={styles.icon} />
          <h3>React.js</h3>
          <p>Component-based UI development</p>
        </div>

        <div className={styles.card}>
          <Monitor className={styles.icon} />
          <h3>HTML & CSS</h3>
          <p>Responsive and modern designs</p>
        </div>

        <div className={styles.card}>
          <Figma className={styles.icon} />
          <h3>UI/UX Basics</h3>
          <p>Wireframing & layout understanding</p>
        </div>

        <div className={styles.card}>
          <Layers className={styles.icon} />
          <h3>Redux / State Mgmt</h3>
          <p>State handling & logic separation</p>
        </div>

        <div className={styles.card}>
          <Rocket className={styles.icon} />
          <h3>Performance</h3>
          <p>Faster, optimized UI building</p>
        </div>

      </div>

    </section>
    </motion.section>




    
  );
}
