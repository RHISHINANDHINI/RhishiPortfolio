
function Education() {
  return (
    <section className="education-section" id="education">

      <div className="section-heading">

        <p className="section-tag">
          EDUCATION
        </p>

        <h2>
          My Academic Journey
        </h2>

        <p>
          My education has given me a strong foundation in
          computer science, technology, and problem solving.
        </p>

      </div>


      <div className="education-list">

        {/* BE */}

        <div className="education-card">

          <div className="education-icon">
            CSE
          </div>

          <div className="education-content">

            <span className="education-year">
              2024 - 2028
            </span>

            <h3>
              Bachelor of Engineering in Computer Science
            </h3>

            <h4>
              Dr. N.G.P. Institute of Technology
            </h4>

            <p>
              Currently pursuing my BE in Computer Science and
              Engineering, with interests in web development,
              artificial intelligence, IoT and real-world
              technology solutions.
            </p>

            <div className="education-tags">
              <span>Computer Science</span>
              <span>Web Development</span>
              <span>AI</span>
              <span>IoT</span>
            </div>

          </div>

        </div>


        {/* HSC */}

        <div className="education-card">

          <div className="education-icon">
            HSC
          </div>

          <div className="education-content">

            <span className="education-year">
              Higher Secondary
            </span>

            <h3>
              Higher Secondary Certificate
            </h3>

            <h4>
              HSC
            </h4>

            <p>
              Completed my higher secondary education with a
              strong academic performance and a foundation that
              led me towards computer science and technology.
            </p>

            <div className="education-score">
              <span>
                Academic Score
              </span>

              <strong>
                93%
              </strong>
            </div>

          </div>

        </div>


        {/* SSLC */}

        <div className="education-card">

          <div className="education-icon">
            SSLC
          </div>

          <div className="education-content">

            <span className="education-year">
              Secondary Education
            </span>

            <h3>
              Secondary School Leaving Certificate
            </h3>

            <h4>
              SSLC
            </h4>

            <p>
              Completed my secondary education with a strong
              academic foundation and consistent performance.
            </p>

            <div className="education-score">
              <span>
                Academic Score
              </span>

              <strong>
                93%
              </strong>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;

