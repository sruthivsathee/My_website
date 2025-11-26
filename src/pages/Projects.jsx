import styles from "./Projects.module.css";
import ProjectCard from "../components/ProjectCard";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website built using React and modern UI.",
      github: "#"
    },
    {
      title: "E-Commerce UI",
      description: "Frontend UI for an e-commerce platform with product grid.",
      github: "#"
    },
    {
      title: "Weather App",
      description: "Weather forecasting app using OpenWeather API.",
      github: "#"
    },
    {
      title: "Movie Finder",
      description: "Search movies using OMDB API with responsive UI.",
      github: "#"
    },
    {
      title: "Todo App",
      description: "A clean and responsive todo app with React hooks.",
      github: "#"
    },
    {
      title: "Blog Website",
      description: "Blog UI with categories, search, and recent posts.",
      github: "#"
    },
    {
      title: "Fitness Dashboard",
      description: "Dashboard UI with charts and workout tracker.",
      github: "#"
    },
    {
      title: "Chat App UI",
      description: "Modern messaging interface with clean layout.",
      github: "#"
    },
    {
      title: "Food Recipe App",
      description: "Search recipes with ingredients and steps using API.",
      github: "#"
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}      // start animation
      animate={{ opacity: 1, y: 0 }}       // end animation
      exit={{ opacity: 0, y: -20 }}        // when leaving page
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="projects" className={styles.projectsSection}>
      
      <div className={styles.header}>
        <p className={styles.small}>My Work</p>
        <h2 className={styles.title}>PROJECTS</h2>
      </div>

      <div className={styles.grid}>
        {projects.map((prj, index) => (
          <ProjectCard 
            key={index} 
            title={prj.title}
            description={prj.description}
            github={prj.github}
          />
        ))}
      </div>

    </section>
    </motion.section>






    
  );
}
