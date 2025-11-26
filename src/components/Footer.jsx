import styles from "./Footer.module.css";
import { ArrowUp, Linkedin, Github } from "lucide-react";

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>

      {/* TOP GRADIENT BORDER */}
      <div className={styles.gradientBorder}></div>

      {/* Floating Social Icons */}
      <div className={styles.socialIcons}>
        <a href="https://www.linkedin.com/in/sruthi195" target="_blank">
          <Linkedin size={24} />
        </a>
        <a href="https://github.com/" target="_blank">
          <Github size={24} />
        </a>
      </div>

      <p>© 2025 Copyright – All Rights Reserved.</p>

      {/* Back to Top Button */}
      <button className={styles.backToTop} onClick={scrollToTop}>
        <ArrowUp size={20} />
      </button>

    </footer>
  );
}
