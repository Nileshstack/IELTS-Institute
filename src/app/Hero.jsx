import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.headline}>Achieve Your Dream IELTS Band</h1>
        <p className={styles.subtext}>Expert guidance, AI-powered practice, and real mock tests to help you succeed.</p>
        <a href="#features" className={styles.btn}>Get Started</a>
      </div>
      <div className={styles.image}>
        <img src="/logo.jpg" alt="IELTS Institute Banner" />
      </div>
    </section>
  );
};

export default Hero;
