
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="hero-status">
          <span className="status-dot"></span>
          SOFTWARE DEVELOPMENT JOURNEY
        </div>

        <p className="hero-label">
          HELLO, WELCOME TO MY WORLD
        </p>

        <h1>
          Building Ideas
          <br />
          Into <span>Digital Reality.</span>
        </h1>

        <h2>
          Hi, I'm Fahima — Aspiring Software Developer.
        </h2>

        <p className="hero-description">
          I enjoy turning ideas into practical software.
          From C and C++ programming to full-stack web
          applications, I'm continuously learning,
          building projects, and improving my engineering skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            Explore My Work <span>↗</span>
          </a>

          <a
            href="https://github.com/fahimaAzizi"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub Profile
          </a>
        </div>

        <div className="hero-socials">
          <span>FOCUSED ON</span>
          <span>Problem Solving</span>
          <span>Software Engineering</span>
          <span>Continuous Learning</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>

        <div className="developer-card">
          <div className="developer-card-top">
            <span></span>
            <span></span>
            <span></span>
            <p>developer.js</p>
          </div>

          <div className="developer-code">
            <p><span className="code-purple">const</span> developer = {"{"}</p>
            <p className="code-indent">
              name: <span className="code-green">"Fahima"</span>,
            </p>
            <p className="code-indent">
              role: <span className="code-green">"Software Developer"</span>,
            </p>
            <p className="code-indent">
              skills: [
            </p>
            <p className="code-indent code-more">
              <span className="code-yellow">"C++"</span>,
              <span className="code-yellow">"React"</span>,
            </p>
            <p className="code-indent code-more">
              <span className="code-yellow">"JavaScript"</span>,
              <span className="code-yellow">"Python"</span>
            </p>
            <p className="code-indent">],</p>
            <p className="code-indent">
              mindset: <span className="code-green">"Always Learning"</span>
            </p>
            <p>{"}"}</p>
            <p className="code-comment">
              // Building something better every day.
            </p>
          </div>
        </div>

        <div className="hero-tag">
          <span>✦</span> LEARN. BUILD. IMPROVE.
        </div>
      </div>
    </section>
  );
}

export default Hero;
