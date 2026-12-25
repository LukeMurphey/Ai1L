import React from "react";

const points = [
  {
    title: "Focuses on a defense of the New Testament",
    intro:
      "The New Testament is what Christians most likely know well. This content focuses on Jesus' resurrection and the Gospel accounts because:",
    items: [
      "Christianity rises or falls on the resurrection: Paul says so in 1 Corinthians 15.",
      "It lets Christians build on their strength (the New Testament) instead of a field they have little background in (cosmology, entomology, etc.).",
      "It makes the class more knowledgeable in the Gospel accounts, a nice side benefit.",
    ],
  },
  {
    title: "Supports a class environment",
    intro:
      "Many apologetics books were written for readers, not for teachers to teach, and their study guides are often an afterthought. This material makes the teacher's job easier with:",
    items: [
      "Briefing statements to help the teacher achieve the goals of each session",
      "Discussion notes to help manage the discussion",
      "Slides with visualizations, quotes, and pictures that make the content understandable and impactful",
      "References to related books and videos so the teacher can prepare",
    ],
  },
  {
    title: "Exposes Christians to recent New Testament research",
    intro:
      "Recent New Testament studies have given more reasons to see the Gospels as the product of eyewitness testimony. Too often, Christians are unaware of these developments.",
    items: [],
  },
];

const About = () => (
  <div className="page">
    <header className="page-header">
      <h1>About</h1>
      <p className="lead">
        Apologetics in One Lesson is a study guide for Bible classes and small
        groups. It defends the New Testament the way the New Testament defends
        itself: as the product of eyewitness testimony focused on the
        resurrection.
      </p>
    </header>

    <div className="feature-grid">
      {points.map((point, index) => (
        <section className="panel feature" key={point.title}>
          <span className="feature__num">{index + 1}</span>
          <h2>{point.title}</h2>
          <p>{point.intro}</p>
          {point.items.length > 0 && (
            <ul>
              {point.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  </div>
);

export default About;
