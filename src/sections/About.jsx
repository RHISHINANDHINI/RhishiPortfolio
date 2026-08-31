
function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="section-heading about-heading">

          <p className="section-tag">
            ABOUT ME
          </p>

          <h2>
            Turning Ideas Into
            <span>Real Solutions.</span>
          </h2>

        </div>


        <div className="about-content">

          <div className="about-main">

            <p className="about-lead">
              I’m a Computer Science Engineering student with a
              curiosity for technology and a passion for creating
              meaningful digital experiences.
            </p>

            <p>
              I enjoy turning ideas into practical solutions through
              web development, artificial intelligence, and IoT.
              From developing applications to exploring new
              technologies, I’m always looking for ways to learn,
              experiment, and build something useful.
            </p>

            <p>
              My journey is driven by curiosity, creativity, and the
              desire to create technology that makes a real difference.
            </p>

          </div>


          <div className="about-features">

            <article className="about-feature">

              <div className="feature-number">
                01
              </div>

              <div>
                <h3>
                  Web Development
                </h3>

                <p>
                  Crafting clean, responsive experiences
                  that are simple to use.
                </p>
              </div>

            </article>


            <article className="about-feature">

              <div className="feature-number">
                02
              </div>

              <div>
                <h3>
                  Artificial Intelligence
                </h3>

                <p>
                  Exploring intelligent systems that turn
                  data into useful solutions.
                </p>
              </div>

            </article>


            <article className="about-feature">

              <div className="feature-number">
                03
              </div>

              <div>
                <h3>
                  IoT
                </h3>

                <p>
                  Connecting software with the physical
                  world through smart devices and sensors.
                </p>
              </div>

            </article>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;

