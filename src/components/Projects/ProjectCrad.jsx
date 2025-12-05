import React from "react";
import styles from "./ProjectCard.module.css";

const ProjectCrad = ({
  project: { title, imgSrc, description, skills, demo, github },
}) => {
  return (
    <div className={styles.card}>
      <img
        src={imgSrc}
        alt={title}
        className={`${styles.image} card-img-top`}
      />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.skills}>
        {skills.map((skill, idx) => (
          <li key={idx} className={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>
      <div className={styles.links}>
        <a href={demo} className={styles.link}>
          Demo
        </a>
        <a href={github} className={styles.link}>
          Github
        </a>
      </div>
    </div>
  );
};

export default ProjectCrad;
