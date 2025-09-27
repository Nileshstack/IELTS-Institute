import React from "react";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer} id="contact">
    <div className={styles.content}>
      <div className={styles.brand}>IELTS Institute</div>
      <div className={styles.links}>
        <a href="#features">Features</a>
        <a href="#testimonials">Testimonials</a>
        <a href="mailto:info@ieltsinstitute.com">Contact</a>
      </div>
      <div className={styles.info}>
        <span>Email: info@ieltsinstitute.com</span>
        <span>Phone: +91-98005-43000</span>
        <span>© 2025 IELTS Institute</span>
      </div>
    </div>
  </footer>
);

export default Footer;
