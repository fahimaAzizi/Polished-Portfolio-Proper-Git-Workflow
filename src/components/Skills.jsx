
function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "JavaScript", "Python", "Java"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React", "Vite"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database & Tools",
      skills: ["PostgreSQL", "Prisma", "Git", "GitHub", "CMake"],
    },
  ];

  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <p className="section-subtitle">MY TECHNICAL ABILITIES</p>
        <h2>My <span>Skills</span></h2>
        <p>
          Technologies and tools I have learned and used
          while building practical projects.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <span className="skill-number">
              0{index + 1}
            </span>

            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
