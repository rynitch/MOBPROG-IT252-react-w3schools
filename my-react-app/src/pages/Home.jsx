import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-wrapper">
      <div className="profile-card">
        {/* Decorative Top Title */}
        <div className="card-header-deco">
          <span>·· — ʚ</span>
          <h2>Welcome to my Profile Card!</h2>
          <span>ɞ — ··</span>
        </div>

        {/* Stacked Circular Navigation Buttons */}
        <div className="card-nav-list">
          <Link to="/about" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/miffy1.jpg" alt="About Me" />
            </div>
            <span>About Me!</span>
          </Link>

          <Link to="/contact" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/miffy2.jpg" alt="Contact Me" />
            </div>
            <span>Contact Me!</span>
          </Link>

          <Link to="/projects" className="card-nav-item">
            <div className="circle-icon-wrapper">
              <img src="/img/miffy3.jpg" alt="Projects" />
            </div>
            <span>Projects</span>
          </Link>
        </div>

        {/* Decorative Bottom Footer */}
        <div className="card-footer-deco">·· — ౨ৎ — ··</div>
      </div>
    </div>
  );
}

export default Home;
