import React from "react";
import styles from "./Features.module.css";

const features = [
  {
    title: "Speaking Practice",
    desc: "Interactive speaking sessions with expert trainers and instant feedback.",
    icon: "/window.svg"
  },
  {
    title: "Mock Tests",
    desc: "Real exam simulations to boost your confidence and readiness.",
    icon: "/file.svg"
  },
  {
    title: "AI Band Score",
    desc: "Get your band score instantly with our AI-powered evaluation system.",
    icon: "/globe.svg"
  },
  {
    title: "Personalized Study Plan",
    desc: "Tailored study plans to fit your strengths and weaknesses.",
    icon: "/courses.svg"
  }
];

const Features = () => (
  <section className={styles.features} id="features">
    <h2 className={styles.Maintitle}>Our Key Features</h2>
    <div className={styles.cards}>
      {features.map((f, i) => (
       <div className={`${styles.card} ${(i === 2 || i === 1) ? styles.hilight : ""}`} key={i}>
          <img src={f.icon} alt={f.title + " icon"} className={styles.icon} />
          <h3 className={styles.title}>{f.title}</h3>
          <p className={styles.desc}>{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
