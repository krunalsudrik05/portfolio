import React from "react";
import styles from "./Contact.module.css";
import emailIcon from "../../assets/contact/email.png";
import linkedinIcon from "../../assets/contact/linkdin.png";
import githubIcon from "../../assets/contact/github.png";

const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={emailIcon} alt="email icon" />
          <a href="mailto:krunalsudrik05@gmail.com">krunalsudrik05@gmail.com</a>
        </li>
        <li className={styles.link}>
          <img src={linkedinIcon} alt="linkdin icon" />
          <a href="https://www.linkedin.com/in/krunal-sudrik-827835250/">
            https://www.linkedin.com/in/krunal-sudrik-827835250/
          </a>
        </li>
        <li className={styles.link}>
          <img src={githubIcon} alt="github icon" />
          <a href="https://github.com/krunalsudrik05">
            https://github.com/krunalsudrik05
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default Contact;
