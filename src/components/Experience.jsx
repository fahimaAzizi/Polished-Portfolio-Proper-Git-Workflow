
function Experience() {
  const experiences = [
    {
      year: "2026",
      type: "PROJECT EXPERIENCE",
      title: "Full-Stack Development",
      description:
        "Built practical web applications using React, Node.js, PostgreSQL, Prisma, and modern development tools.",
      skills: ["React", "Node.js", "PostgreSQL"],
    },
    {
      year: "2026",
      type: "PROGRAMMING EXPERIENCE",
      title: "C & C++ Development",
      description:
        "Developed data structures, algorithm solutions, and a file-based database with testing and documentation.",
      skills: ["C", "C++", "CMake"],
    },
    {
      year: "2026",
      type: "CONTINUOUS LEARNING",
      title: "Software Engineering Journey",
      description:
        "Continuously improving programming, problem-solving, Git, software design, and development skills.",
      skills: ["Git", "Algorithms", "Problem Solving"],
    },
  ];

  return (
    <section className="experience section" id="experience">
      <div className="section-heading">
        <p className="section-subtitle">MY JOURNEY</p>

        <h2>Learning & <span>Experience</span></h2>

        <p>
          My practical experience, technical growth,
          and journey into software development.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((item, index) => (
          <article className="experience-card" key={index}>
            <div className="experience-year">
              {item.year}
            </div>

            <div className="experience-content">
              <span className="experience-type">
                {item.type}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="experience-skills">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
