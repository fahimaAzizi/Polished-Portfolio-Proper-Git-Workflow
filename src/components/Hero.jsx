
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Fahima</span>
        </h1>

        <h2>Aspiring Software Developer</h2>

        <p>
          I build projects, solve programming problems, and continuously
          improve my skills in software development.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            Explore My Projects
          </a>

          <a
            href="https://github.com/fahimaAzizi"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            Visit GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
