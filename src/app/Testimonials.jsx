import React from "react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Amanpreet K.",
    review:
      "I improved my speaking band from 6.0 to 7.5! The AI feedback and mock tests were super helpful.",
    avatar: "/avatar2.png"
  },
  {
    name: "Priya S.",
    review:
      "The trainers are amazing and the study plan was perfect for my busy schedule. Highly recommend!",
    avatar: "/avatar3.png"
  },
  {
    name: "Rahul M.",
    review:
      "I loved the instant band score feature. It kept me motivated and focused on my weak areas.",
    avatar: "/avatar1.png"
  }
];

const Testimonials = () => (
  <section className={styles.testimonials} id="testimonials">
    <h2 className={styles.title}>Student Testimonials</h2>
    <div className={styles.cards}>
      {testimonials.map((t, i) => (
        <div className={`${styles.card} ${(i==1) ? styles.hilight: ""}`} key={i}>
          <img src={t.avatar} alt={t.name + " avatar"} className={styles.avatar} />
          <p className={styles.review}>“{t.review}”</p>
          <div className={styles.name}>{t.name}</div>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
