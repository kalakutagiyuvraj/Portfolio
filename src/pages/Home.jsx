import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <p className="intro">Hello, I'm</p>

        <h1>Yuvraj Kalakutagi</h1>

        <h2>Full Stack Developer</h2>

        <p>
          I build responsive and user-friendly web applications
          using modern web technologies. I enjoy solving problems
          and continuously improving my development skills.
        </p>

        <div className="home-buttons">
          <Link to="/projects">View Projects</Link>

          <Link to="/contact">Contact Me</Link>

          <a href="/resume.pdf" download>
            Download Resume
          </a>
        </div>

        <div className="home-socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="home-image">
        <img
          src="/images/profile.png"
          alt="Yuvraj Kalakutagi"
        />
      </div>
    </section>
  );
}

export default Home;