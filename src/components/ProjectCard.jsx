import styles from "./ProjectCard.module.css";
import { Github } from "lucide-react";

export default function ProjectCard({ title, description, github }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>

      <a href={github} target="_blank" className={styles.icon}>
        <Github size={26} />
      </a>
    </div>
  );
}
