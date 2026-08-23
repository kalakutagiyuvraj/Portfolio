import React from "react";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "Bootstrap",
        "JavaScript",
        "React",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Java",
        "Spring Boot",
        "REST API",
      ],
    },
    {
      title: "Database",
      skills: [
        "MySQL",
        "MongoDB",
      ],
    },
    {
      title: "Tools",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
      ],
    },
  ];

  return (
    <section className="skills">
      <div className="section-heading">
        <p>What I Work With</p>
        <h2>My Skills</h2>
      </div>

      <div className="skills-container">
        {skillCategories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;