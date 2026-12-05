
function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-heading">
        <p className="section-subtitle">GET IN TOUCH</p>

        <h2>Let's Work <span>Together</span></h2>

        <p>
          Have a project, opportunity, or idea?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-card">
        <div className="contact-message">
          <h3>Let's Connect!</h3>

          <p>
            I'm interested in learning, collaborating,
            and exploring opportunities in software
            development.
          </p>
        </div>

        <div className="contact-links">
          <a href="mailto:your-email@example.com">
            <span>Email</span>
            <strong>Send Me an Email →</strong>
          </a>

          <a
            href="https://github.com/fahimaAzizi"
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <strong>Explore My Repositories →</strong>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            <strong>Connect With Me →</strong>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
