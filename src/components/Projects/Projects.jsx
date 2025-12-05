import React from "react";
import styles from "./Projects.module.css";
import projects from "../../data/projects.json";
import ProjectCrad from "./ProjectCrad";

const Projects = () => {
  return (
    <section id="projects" className={styles.container}>
      <h2 className={styles.title}>Projects</h2>
      <div className={styles.project}>
        {projects.map((project, index) => (
          <ProjectCrad key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
