
function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>I'm an Aspiring Software Developer</h3>

          <p>
            I'm passionate about programming, technology,
            and building useful software applications.
            I enjoy learning how things work and turning
            ideas into practical projects.
          </p>

          <p>
            My journey includes working with C, C++,
            JavaScript, React, Node.js, and databases.
            I'm continuously improving my programming
            and problem-solving skills.
          </p>

          <p>
            My goal is to become a skilled software
            developer and build meaningful technology
            projects.
          </p>

          <a href="#projects" className="primary-button">
            Explore My Work
          </a>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span>01</span>
            <h4>Problem Solving</h4>
            <p>Enjoy solving programming challenges.</p>
          </div>

          <div className="detail-card">
            <span>02</span>
            <h4>Continuous Learning</h4>
            <p>Always exploring new technologies.</p>
          </div>

          <div className="detail-card">
            <span>03</span>
            <h4>Project Building</h4>
            <p>Turning knowledge into practical work.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
