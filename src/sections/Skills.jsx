function Skills() {
  const skillGroups = [
    {
      number: "01",
      title: "Programming",
      skills: ["Java", "Python", "C"]
    },
    {
      number: "02",
      title: "Web Development",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js"
      ]
    },
    {
      number: "03",
      title: "Database",
      skills: [
        "MongoDB",
        "MySQL",
        "PostgreSQL"
      ]
    },
    {
      number: "04",
      title: "Other Technologies",
      skills: [
        "IoT",
        "Git",
        "GitHub",
        "REST API"
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="section-heading">

        <p className="section-tag">
          MY SKILLS
        </p>

        <h2>
          Technologies I Work With
        </h2>

        <p>
          I enjoy building practical applications using
          programming, web development, databases and
          IoT technologies.
        </p>

      </div>


      <div className="skills-grid">

        {skillGroups.map((group) => (
          <article
            className="skill-card"
            key={group.number}
          >

            <div className="skill-card-top">

              <span className="skill-number">
                {group.number}
              </span>

              <span className="skill-arrow">
                ↗
              </span>

            </div>

            <h3>
              {group.title}
            </h3>

            <div className="skill-list">

              {group.skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Skills;