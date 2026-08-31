function Projects() {
  const projects = [
    {
      number: "01",
      title: "Welfare Guide AI",
      category: "AI • Web Application",
      description:
        "An intelligent government scheme recommendation platform designed to help users discover welfare schemes based on their profile, income and requirements.",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
        "AI"
      ],
      status: "Major Project",
      github: "#",
      demo: "#"
    },

    {
      number: "02",
      title: "Smart Crop Monitoring",
      category: "AI • IoT • Agriculture",
      description:
        "A drone-based smart crop monitoring concept designed to identify crop diseases, weeds and pests using AI-powered image analysis.",
      technologies: [
        "Python",
        "AI",
        "IoT",
        "Computer Vision"
      ],
      status: "Hackathon",
      github: "#",
      demo: "#"
    },

    {
      number: "03",
      title: "Smart Glucose Monitoring",
      category: "IoT • Healthcare",
      description:
        "An IoT-based healthcare concept focused on monitoring glucose-related data and providing useful information through connected devices.",
      technologies: [
        "IoT",
        "Sensors",
        "Python",
        "Web"
      ],
      status: "Research Project",
      github: "#",
      demo: "#"
    },

    {
      number: "04",
      title: "Gym Management System",
      category: "Full Stack Web Application",
      description:
        "A complete gym management platform for managing members, trainers, plans, attendance and other gym operations through a centralized dashboard.",
      technologies: [
        "React",
        "Node.js",
        "PostgreSQL",
        "REST API"
      ],
      status: "Full Stack",
      github: "#",
      demo: "#"
    },

    {
      number: "05",
      title: "Warehouse Stock System",
      category: "Database • Web Application",
      description:
        "A stock management system designed to track products, warehouses, stock transfers and inventory levels across multiple locations.",
      technologies: [
        "React",
        "SQL",
        "REST API",
        "CRUD"
      ],
      status: "Database Project",
      github: "#",
      demo: "#"
    },

    {
      number: "06",
      title: "Pet Care Platform",
      category: "Web Development",
      description:
        "A web application concept designed to provide useful pet care information and organize services for pet owners.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React"
      ],
      status: "Web Project",
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="section-heading">

        <p className="section-tag">
          MY PROJECTS
        </p>

        <h2>
          Things I've Built
        </h2>

        <p>
          A selection of projects where I applied programming,
          web development, AI, IoT and database technologies
          to solve practical problems.
        </p>

      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <article
            className="project-card"
            key={project.number}
          >

            <div className="project-top">

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-status">
                {project.status}
              </span>

            </div>

            <div className="project-content">

              <p className="project-category">
                {project.category}
              </p>

              <h3>
                {project.title}
              </h3>

              <p className="project-description">
                {project.description}
              </p>

            </div>

            <div className="project-technologies">

              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}

            </div>

            <div className="project-actions">

              <a
                href={project.github}
                className="project-link"
              >
                GitHub
                <span>↗</span>
              </a>

              <a
                href={project.demo}
                className="project-link secondary-project-link"
              >
                Live Demo
                <span>↗</span>
              </a>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Projects;