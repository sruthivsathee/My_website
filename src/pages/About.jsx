import styles from "./About.module.css";
import sruthiPic from "../assets/sruthi.jpg";
import { Phone, Mail, MapPin, User } from "lucide-react";
import cvFile from "../assets/cv.pdf";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}      // start animation
      animate={{ opacity: 1, y: 0 }}       // end animation
      exit={{ opacity: 0, y: -20 }}        // when leaving page
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="about" className={styles.aboutSection}>
      <div className={styles.header}>
        <p className={styles.small}>Nice to meet you!</p>
        <h2 className={styles.title}>WELCOME TO MY ABOUT PAGE</h2>
      </div>

      <div className={styles.container}>
        <div className={styles.photoBox}>
          <img src={sruthiPic} alt="Sruthi" className={styles.photo} />
        </div>

        <div className={styles.textBox}>
          <h3 className={styles.name}>Sruthi V S</h3>
          <p className={styles.sub}>Frontend Developer based in India</p>

          <p className={styles.description}>
            Born in 1995 and living in India. I build attractive and modern web
            interfaces using React. I focus on clean UI, smooth animations, and
            responsive layouts. My goal is to continuously learn, create, and
            improve through passion and perseverance.
          </p>

          <a href={cvFile} download="Sruthi_CV.pdf" className={styles.cvButton}>
            Download CV
          </a>
        </div>
      </div>

      <div className={styles.gridArea}>
        <div className={styles.gridItem}>
          <h1 className={styles.gridNumber}>3+</h1>
          <p className={styles.gridLabel}>
            Years
            <br />
            Experience
          </p>
          <p className={styles.gridText}>
            Hello there! My name is Sruthi. I’m a frontend developer, passionate
            about creating clean and modern interfaces.
          </p>
        </div>

        <div className={styles.gridItem}>
          <h1 className={styles.gridNumber}>20+</h1>
          <p className={styles.gridLabel}>
            Clients
            <br />
            Projects
          </p>
          <p className={styles.gridText}>
            With years of learning and creating, I have acquired strong skills
            to make your project successful.
          </p>
        </div>

        <div className={styles.gridItem}>
          <blockquote className={styles.quote}>
            “One machine can do the work of fifty ordinary men. No machine can
            do the work of one extraordinary man. - Elbert Hubbard”
          </blockquote>
        </div>
      </div>

      <div className={styles.personalBox}>
        <div className={styles.infoItem}>
          <Phone size={20} className={styles.icon} />
          +91 977 844 5021
        </div>

        <div className={styles.infoItem}>
          <User size={20} className={styles.icon} />
          Sruthi V S
        </div>

        <div className={styles.infoItem}>
          <Mail size={20} className={styles.icon} />
          sruthisathee@gmail.com
        </div>

        <div className={styles.infoItem}>
          <MapPin size={20} className={styles.icon} />
          India
        </div>
      </div>
    </section>
    </motion.section>




    
  );
}
