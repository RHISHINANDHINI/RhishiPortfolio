function Achievements() {
  const achievements = [
    {
      number: "01",
      year: "2026",
      title: "Hackathon Participant",
      organization: "State India Hackathon",
      description:
        "Worked on an AI-based smart crop monitoring solution focused on identifying crop diseases, weeds and pests using intelligent image analysis.",
      tag: "HACKATHON"
    },
    {
      number: "02",
      year: "2026",
      title: "Paper Presentation",
      organization: "Technical Conference",
      description:
        "Presented technical research concepts and explored practical applications of emerging technologies through academic paper presentations.",
      tag: "RESEARCH"
    },
    {
      number: "03",
      year: "2026",
      title: "MERN Stack Internship",
      organization: "Nextskill Technology",
      description:
        "Gained practical experience developing web applications using modern frontend, backend, API and database technologies.",
      tag: "INTERNSHIP"
    },
    {
      number: "04",
      year: "2026",
      title: "IoT Certification",
      organization: "NPTEL",
      description:
        "Completed an IoT-focused certification and strengthened knowledge of connected devices, sensors and IoT concepts.",
      tag: "CERTIFICATION"
    }
  ];

  return (
    <section className="achievements-section" id="achievements">

      <div className="section-heading">

        <p className="section-tag">
          EXPERIENCE & ACHIEVEMENTS
        </p>

        <h2>
          Learning Beyond the Classroom
        </h2>

        <p>
          A few experiences that helped me build practical skills,
          explore new technologies and grow as a computer science student.
        </p>

      </div>

      <div className="achievements-container">

        <div className="achievement-line"></div>

        {achievements.map((achievement, index) => (
          <div
            className={`achievement-item ${
              index % 2 === 0 ? "left" : "right"
            }`}
            key={achievement.number}
          >

            <div className="achievement-dot">
              <span></span>
            </div>

            <article className="achievement-card">

              <div className="achievement-card-top">

                <span className="achievement-number">
                  {achievement.number}
                </span>

                <span className="achievement-year">
                  {achievement.year}
                </span>

              </div>

              <span className="achievement-tag">
                {achievement.tag}
              </span>

              <h3>
                {achievement.title}
              </h3>

              <h4>
                {achievement.organization}
              </h4>

              <p>
                {achievement.description}
              </p>

            </article>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Achievements;