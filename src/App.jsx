import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h2 className="logo">Creative Studio</h2>

        <nav>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>

        {/* Section 1 */}
        <section className="hero">
          <h1>Welcome To Creative Studio</h1>
          <p>
            We create modern, responsive and attractive websites
            using HTML, CSS and React.
          </p>

          <button>Explore More</button>
        </section>

        {/* Section 2 */}
        <section className="about">
          <h2>About Us</h2>

          <div className="about-box">
            <div className="about-text">
              <p>
                We are a creative team of developers and designers.
                Our goal is to build beautiful websites with the
                latest technologies.
              </p>
            </div>

            <div className="about-image">
              <img
                src="https://picsum.photos/500/350"
                alt="About"
              />
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="services">
          <h2>Our Services</h2>

          <div className="service-cards">

            <div className="card">
              <h3>Web Design</h3>
              <p>Create beautiful UI designs.</p>
            </div>

            <div className="card">
              <h3>Development</h3>
              <p>Responsive React websites.</p>
            </div>

            <div className="card">
              <h3>SEO</h3>
              <p>Improve website ranking.</p>
            </div>

          </div>
        </section>

        {/* Section 4 */}
        <section className="gallery">
          <h2>Gallery</h2>

          <div className="gallery-box">

            <img src="https://picsum.photos/300/200?1" alt="" />
            <img src="https://picsum.photos/300/200?2" alt="" />
            <img src="https://picsum.photos/300/200?3" alt="" />
            <img src="https://picsum.photos/300/200?4" alt="" />
            <img src="https://picsum.photos/300/200?5" alt="" />
            <img src="https://picsum.photos/300/200?6" alt="" />

          </div>
        </section>

        {/* Section 5 */}
        <section className="contact">
          <h2>Contact Us</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button>Send Message</button>

          </form>
        </section>

      </main>

      <footer className="footer">
        <p>© 2026 Creative Studio. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;