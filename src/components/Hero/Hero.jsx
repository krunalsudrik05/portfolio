import React from "react";
import heroImaeg from "../../assets/hero/heroImage.png";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Hii, I'm <br />
          Krunal Sudrik
        </h1>
        <p className={styles.description}>
          I'm Full-stack web developer with a strong foundation in both
          front-end and back-end technologies, including HTML, CSS, JavaScript,
          Python, SQL, and Django.
        </p>
        <a href="mailto:myemail.com" className={styles.contactBtn}>
          Contact ME
        </a>
      </div>
      <img src={heroImaeg} alt="Hero img of me" className={styles.heroImage} />
    </section>
  );
};

export default Hero;
