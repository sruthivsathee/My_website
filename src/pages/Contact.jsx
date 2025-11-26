import styles from "./Contact.module.css";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_xhytmxf",       // 👉 Replace with your SERVICE ID
        "template_ha8cawg",      // 👉 Replace with your TEMPLATE ID
        formRef.current,
        "YatPE8c1uEB2M3D2A"         // 👉 Replace with your PUBLIC KEY
      )
      .then(
        () => {
          alert("Message sent successfully!");
          formRef.current.reset(); // Clear form
        },
        () => {
          alert("Failed to send the message. Try again.");
        }
      );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="contact" className={styles.contactSection}>

        {/* Header */}
        <div className={styles.header}>
          <p className={styles.small}>Contact</p>
          <h2 className={styles.title}>Reach Out to Me</h2>
        </div>

        {/* INFO BOXES */}
        <div className={styles.infoGrid}>

          <div className={styles.infoCard}>
            <Mail className={styles.icon} />
            <h3>Chat to me</h3>
            <p>I'm here to help.</p>
            <a href="mailto:vssruthivs95@gmail.com">vssruthivs95@gmail.com</a>
          </div>

          <div className={styles.infoCard}>
            <MapPin className={styles.icon} />
            <h3>Visit</h3>
            <p>Come say hello at my workspace.</p>
            <p>Bangalore, India</p>
          </div>

          <div className={styles.infoCard}>
            <Phone className={styles.icon} />
            <h3>Call Me</h3>
            <p>Available Mon–Fri.</p>
            <a href="tel:+919778445021">+91 9778445021</a>
          </div>

        </div>

        {/* MESSAGE SECTION */}
        <div className={styles.messageHeader}>
          <h2>Got an idea you want to build? Let’s make it happen.</h2>
          <p>Tell me what you’re thinking, and we’ll start shaping it together.</p>
        </div>

        {/* CONTACT FORM */}
        <form ref={formRef} onSubmit={sendEmail} className={styles.form}>
          
          <div className={styles.formGroup}>
            <label>First Name *</label>
            <input type="text" name="from_name" placeholder="Your Name" required />
          </div>

          <div className={styles.formGroup}>
            <label>Email *</label>
            <input type="email" name="reply_to" placeholder="Your Email" required />
          </div>

          <div className={styles.formGroup}>
            <label>Subject *</label>
            <input type="text" name="subject" placeholder="Subject" required />
          </div>

          <div className={styles.formGroupFull}>
            <label>Your Message *</label>
            <textarea name="message" placeholder="Your message..." required></textarea>
          </div>

          <button className={styles.submitBtn}>Send Message</button>

        </form>

      </section>
    </motion.section>
  );
}
