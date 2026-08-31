function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thanks! Your message has been submitted.");
  };

  return (
    <section className="contact-section" id="contact">

      <div className="section-heading">

        <p className="section-tag">
          CONTACT
        </p>

        <h2>
          Let's Build Something
        </h2>

        <p>
          Have a project idea, internship opportunity or collaboration
          in mind? Feel free to get in touch.
        </p>

      </div>

      <div className="contact-container">

        <div className="contact-info">

          <span className="contact-label">
            GET IN TOUCH
          </span>

          <h3>
            Have an idea?
            <span>Let's talk.</span>
          </h3>

          <p>
            I'm always interested in learning about new projects,
            technical opportunities and ideas where technology can
            solve a real-world problem.
          </p>

          <div className="contact-details">

            <a
              href="mailto:rhishinandhinia@gmail.com"
              className="contact-detail"
            >
              <div className="contact-icon">
                @
              </div>

              <div>
                <span>Email</span>
                <strong>
                  rhishinandhinia@gmail.com
                </strong>
              </div>
            </a>

            <div className="contact-detail">
              <div className="contact-icon">
                IN
              </div>

              <div>
                <span>Location</span>
                <strong>
                  Tamil Nadu, India
                </strong>
              </div>
            </div>

          </div>

          <div className="social-links">

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <span>↗</span>
            </a>

            <a
              href="#"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <span>↗</span>
            </a>

          </div>

        </div>


        <div className="contact-form-wrapper">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="name">
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="email">
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <label htmlFor="subject">
                Subject
              </label>

              <input
                id="subject"
                type="text"
                placeholder="What would you like to discuss?"
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                rows="6"
                placeholder="Tell me about your project or opportunity..."
                required
              ></textarea>

            </div>


            <button
              type="submit"
              className="contact-submit"
            >
              Send Message
              <span>→</span>
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;