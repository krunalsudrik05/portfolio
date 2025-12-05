import React from "react";
import styles from "./About.module.css";
import aboutImage from "../../assets/about/aboutImage.png";

const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img src={aboutImage} alt="About image" className={styles.aboutImage} />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <div className={styles.aboutItemContent}>
              <h3>Bachelor of Engineering </h3>
              <p>
                Earned a Bachelor's of Engineering degree in
                <b>Information Technology </b> from
                <b>Gujarat Technological University </b> in 2024 with{" "}
                <b>8.62</b>
                CGPA
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <div className={styles.aboutItemContent}>
              <h3>Highher Secondary Certificate </h3>
              <p>
                Earned a Higher Secondary Certificate in
                <b>Science </b> from
                <b>Lal Bahadur Shashtri VIdhyalaya </b> in 2020 with <b>63%</b>
                Percentile
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <div className={styles.aboutItemContent}>
              <h3>Secondary School Certificate </h3>
              <p>
                Earned a Secondary School Certificate from
                <b>Lal Bahadur Shashtri Vidhyalaya </b> in 2018 with{" "}
                <b>91.57</b>
                Percentile
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default About;
