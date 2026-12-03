
function Projects() {
  const projects = [
    {
      number: "01",
      title: "C++ Data Structures Library",
      category: "C++ / Data Structures",
      description:
        "A C++ library implementing fundamental data structures with testing, CMake, and documentation.",
      technologies: ["C++", "CMake", "GoogleTest"],
      status: "Completed",
    },
    {
      number: "02",
      title: "LeetCode Pattern Practice",
      category: "Algorithms / Problem Solving",
      description:
        "A collection of coding problems organized by patterns, with solutions and learning notes.",
      technologies: ["C++", "Algorithms", "Git"],
      status: "In Progress",
    },
    {
      number: "03",
      title: "Full-Stack Task Manager",
      category: "Full-Stack Development",
      description:
        "A task management application built with React, Node.js, Flask, and PostgreSQL.",
      technologies: ["React", "Node.js", "PostgreSQL"],
      status: "Completed",
    },
    {
      number: "04",
      title: "AI-Powered Blog Platform",
      category: "AI / Web Development",
      description:
        "A blogging platform with AI-powered title suggestions and a modern user interface.",
      technologies: ["React", "Node.js", "Groq AI"],
      status: "Completed",
    },
    {
      number: "05",
      title: "Real-Time Chat Application",
      category: "Full-Stack / Real-Time",
      description:
        "A real-time messaging application using Socket.IO, JWT authentication, and PostgreSQL.",
      technologies: ["React", "Socket.IO", "JWT"],
      status: "In Progress",
    },
    {
      number: "06",
      title: "Mini Interpreter & Database",
      category: "C Programming / Systems",
      description:
        "A C11 project featuring file-based storage, CRUD operations, indexing, transactions, backup, and restore.",
      technologies: ["C11", "CMake", "File Handling"],
      status: "Completed",
    },
  ];

  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <p className="section-subtitle">MY RECENT WORK</p>

        <h2>Featured <span>Projects</span></h2>

        <p>
          A selection of my programming projects,
          practical work, and learning journey.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-status">
                {project.status}
              </span>
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/fahimaAzizi"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Explore on GitHub →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
