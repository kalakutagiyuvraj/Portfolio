import React from "react";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Snack Bar Project",
      description:
        "A responsive snack bar website designed to present food items with an interactive and user-friendly interface.",
      image: "/images/snack-bar.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      github:
        "https://github.com/kalakutagiyuvraj/Snack-Bar-Project",
      live: "#",
    },

    {
      id: 2,
      title: "Bank of Bhishma",
      description:
        "A banking web application project focused on creating a user-friendly interface and implementing banking-related functionality.",
      image: "/images/bank-of-bhishma.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      github:
        "https://github.com/kalakutagiyuvraj/Bank-of-Bhishma",
      live: "#",
    },

    {
      id: 3,
      title: "GameVerse",
      description:
        "A gaming-focused web application designed to provide an engaging interface for exploring and interacting with games.",
      image: "/images/gameverse.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      github:
        "https://github.com/kalakutagiyuvraj/GameVerse",
      live: "#",
    },
  ];

  return (
    <section className="projects">
      <div className="section-heading">
        <p>My Recent Work</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.title} project`}
                loading="lazy"
              />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;