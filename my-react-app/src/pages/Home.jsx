import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-wrapper">
      <section className="profile-card">
        <div className="card-header-deco">
          <span>🌿</span>
          <h2>🐾 Welcome to Reyna&apos;s Cozy Cottage Portfolio 🐾</h2>
          <span>🌿</span>
        </div>

        <nav className="card-nav-list" aria-label="Portfolio Sections">
          <Link to="/about" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/miffy1.png" alt="About Me Cat Icon" />
            </div>
            <span>About Me</span>
          </Link>

          <Link to="/projects" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/miffy2.png" alt="Projects Cat Icon" />
            </div>
            <span>My Projects</span>
          </Link>

          <Link to="/contact" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/miffy3.png" alt="Guestbook Cat Icon" />
            </div>
            <span>Guestbook &amp; Survey</span>
          </Link>
        </nav>

        <div className="card-footer-deco">
          ✿ 🐈 ✿ 🍵 ✿ 🌿 ✿
        </div>
      </section>
    </div>
  );
};

export default Home;
