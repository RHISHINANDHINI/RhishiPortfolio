function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            RN
          </div>

          <div>
            <h3>Rhishi Nandhini</h3>
            <p>Computer Science Student & Developer</p>
          </div>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Rhishi Nandhini. All rights reserved.
        </p>

        <p>
          Built with React
        </p>
      </div>
    </footer>
  );
}

export default Footer;