import photo from '../assets/photo.png';

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-background">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>
      </div>

      <div className="hero-container">

        <div className="hero-content">

          <p className="hero-intro">
            HELLO, I'M
          </p>

          <h1>
            Rhishinandhini
            <span>Arulmozhi.</span>
          </h1>

          <h2>
            Computer Science Engineering Student
          </h2>

          <p className="hero-description">
            I build web applications and explore AI and IoT-based
            solutions to solve real-world problems.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-button"
            >
              View My Projects
              <span>↗</span>
            </a>

            <a
              href="#contact"
              className="secondary-button"
            >
              Contact Me
            </a>

          </div>

          <div className="hero-tech">

            <span>Java</span>
            <span>Python</span>
            <span>React</span>
            <span>AI</span>
            <span>IoT</span>

          </div>

        </div>


        <div className="hero-visual">

          <div className="hero-image-wrapper">

            <div className="hero-image-ring"></div>

            <div className="hero-image">

              <img src={photo} alt="Rhishinandhini Arulmozhi" className="hero-photo" />

            </div>

            <div className="floating-card floating-card-one">
              <span>01</span>
              <p>Web Development</p>
            </div>

            <div className="floating-card floating-card-two">
              <span>02</span>
              <p>AI + IoT</p>
            </div>

          </div>

        </div>

      </div>

      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default Hero;