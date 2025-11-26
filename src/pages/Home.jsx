import HeroSection from "../components/HeroSection";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <section id="home" className={styles.home}>
      <HeroSection />
    </section>
  );
}
