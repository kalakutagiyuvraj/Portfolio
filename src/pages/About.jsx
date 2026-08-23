import React from "react";

function About() {
  return (
    <section className="about">
      <div className="about-image">
        <img
          src="../../public/images/profile.png"
          alt="About me"
          loading="lazy"
        />
      </div>

      <div className="about-content">
        <p className="section-subtitle">Get To Know Me</p>

        <h2>About Me</h2>

        <p>
          I am a passionate Full Stack Developer interested in
          creating responsive and user-friendly web applications.
          I enjoy working with both frontend and backend technologies.
        </p>

        <p>
          I have experience with HTML, CSS, Bootstrap, JavaScript,
          React, Java and MySQL. I continuously practice development
          and work on projects to improve my technical and
          problem-solving skills.
        </p>

        <div className="about-details">
          <div>
            <strong>Name</strong>
            <span>Yuvraj Kalakutagi</span>
          </div>

          <div>
            <strong>Education</strong>
            <span>BCA</span>
          </div>

          <div>
            <strong>Role</strong>
            <span>Full Stack Developer</span>
          </div>

          <div>
            <strong>Location</strong>
            <span>India</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;