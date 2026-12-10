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
              <img src="/img/me.jpg" alt="About Me" />
            </div>
            <span>About Me</span>
          </Link>

          <Link to="/projects" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/img1.jpg" alt="My Projects" />
            </div>
            <span>My Projects</span>
          </Link>

          <Link to="/gallery" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/cats.jpg" alt="Gallery" />
            </div>
            <span>Gallery</span>
          </Link>

          <Link to="/contact" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/oreocat.jpg" alt="Guestbook & Survey" />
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
