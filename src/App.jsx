import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="logo">MyWebsite</div>

        <nav className="navbar">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>

        <button className="btn">Login</button>
      </header>

      {/* Main */}
      <main className="main">

        <section className="hero">
          <h1>Welcome to My Website</h1>

          <p>
            Build modern websites with React and CSS.
            This simple project demonstrates Header,
            Main and Footer layout.
          </p>

          <button className="hero-btn">
            Get Started
          </button>
        </section>

        <section className="cards">

          <div className="card">
            <h2>HTML</h2>
            <p>Create the structure of your website.</p>
          </div>

          <div className="card">
            <h2>CSS</h2>
            <p>Design beautiful and responsive layouts.</p>
          </div>

          <div className="card">
            <h2>React</h2>
            <p>Build fast and interactive web applications.</p>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 MyWebsite | All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;