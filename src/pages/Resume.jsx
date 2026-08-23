import React from "react";

function Resume() {
  return (
    <section className="resume">
      <div className="section-heading">
        <p>My Professional Profile</p>
        <h2>Resume</h2>
      </div>

      <div className="resume-container">
        <div className="resume-section">
          <h3>Professional Summary</h3>

          <p>
            Passionate Full Stack Developer with knowledge of
            frontend and backend technologies. Interested in building
            responsive, scalable and user-friendly web applications
            while continuously improving technical and
            problem-solving skills.
          </p>
        </div>

        <div className="resume-section">
          <h3>Education</h3>

          <div className="resume-item">
            <div>
              <h4>Bachelor of Computer Applications (BCA)</h4>
              <p>Modern College</p>
            </div>

            <span>Graduated</span>
          </div>
        </div>

        <div className="resume-section">
          <h3>Training & Development</h3>

          <div className="resume-item">
            <div>
              <h4>Full Stack Development</h4>

              <p>
                Training in frontend, backend, database and
                web application development.
              </p>
            </div>
          </div>
        </div>

        <div className="resume-section">
          <h3>Technical Skills</h3>

          <div className="resume-skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>Bootstrap</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Java</span>
            <span>MySQL</span>
            <span>Git</span>
            <span>GitHub</span>
          </div>
        </div>

        <div className="resume-download">
          <a href="/resume.pdf" download>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;