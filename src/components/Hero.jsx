
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting">
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Fahima</span>
        </h1>

        <h2>
          Aspiring Software Developer
        </h2>

        <p className="hero-description">
          I build practical software projects and enjoy
          solving problems through programming.
          Currently learning and developing my skills
          in web development, C, C++, and technology.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            View My Projects
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-circle">
          <span>&lt; / &gt;</span>
        </div>

        <div className="hero-tag">
          Building. Learning. Growing.
        </div>
      </div>
    </section>
  );
}

export default Hero;
