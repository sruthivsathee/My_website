import { Linkedin, Github } from "lucide-react";
import styles from "./Navbar.module.css";
import { smoothScroll } from "../utils/smoothScroll";

export default function Navbar() {
  return (
    <nav className={styles["left-nav"]}>

      {/* Top Section */}
      <div className={styles["nav-top"]}>
        <h1 className={styles["nav-name"]}>Sruthi V S</h1>
      </div>

      {/* Middle Navigation Links */}
      <ul className={styles["nav-links"]}>
        <li onClick={() => smoothScroll("home")}>Home</li>
        <li onClick={() => smoothScroll("about")}>About</li>
        <li onClick={() => smoothScroll("skills")}>Skills</li>
        <li onClick={() => smoothScroll("projects")}>Projects</li>
        <li onClick={() => smoothScroll("contact")}>Contact</li>
      </ul>

      {/* Social Icons - Bottom */}
      <div className={styles["nav-bottom"]}>
        <a
          href="https://www.linkedin.com/in/sruthi195/"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={22} />
        </a>
        <a href="#" target="_blank" rel="noreferrer">
          <Github size={22} />
        </a>
      </div>

    </nav>
  );
}
