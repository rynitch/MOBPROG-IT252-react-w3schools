import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Gallery from './components/Gallery';
import ResourceCredits from './components/ResourceCredits';
import Modal from './components/Modal';
import Home from './pages/Home';
import withLogger from './hoc/withLogger';
import './styles/variables.scss';
import './styles/global.css';

const ContactForm = lazy(() => import('./components/ContactForm'));
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  const projects = [
    {
      id: 1,
      title: "The Floral Journal",
      course: "WEBPROG",
      techStack: ["HTML", "CSS", "Bootstrap", "Figma"],
      isCompleted: true,
    },
    {
      id: 2,
      title: "PurePath Fitness Tracker",
      course: "PROGCON / SDG 3",
      techStack: ["Python", "JSON"],
      isCompleted: true,
    },
    {
      id: 3,
      title: "Cottagecore Cat Portfolio",
      course: "MOBPROG",
      techStack: ["React", "React Router", "Sass", "CSS Modules"],
      isCompleted: true,
    },
  ];

  useEffect(() => {
    const theme = state.darkMode ? 'dark' : 'light';
    document.title = state.darkMode
      ? "Reyna's Cottage Portfolio (Cozy Night)"
      : "Reyna's Cottage Portfolio (Sunny Meadow)";
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div
      data-theme={state.darkMode ? 'dark' : 'light'}
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        transition: 'background-color 0.25s ease, color 0.25s ease',
      }}
    >
      <nav className={headerStyles.navbar}>
        <div className={headerStyles.brandGroup}>
          <Link to="/" className={headerStyles.brandName}>
            🐾 Reyna Mae Nicole Cristobal
          </Link>
          <LegacyBadge />
        </div>

        <div className={headerStyles.navLinks}>
          <Link to="/">Home</Link>
          <Link to="/hobbies">Hobbies</Link>
          <Link to="/gallery">Gallery</Link>
          <button
            className="btn-primary"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            {state.darkMode ? '☀️ Meadow' : '🌙 Cozy Night'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/about"
            element={
              <section className="profile-card" style={{ margin: '2rem auto' }}>
                <h2 style={{ color: 'var(--card-title)' }}>🌿 About Me 🐾</h2>
                <p style={{ marginTop: '0.75rem', lineHeight: '1.6' }}>
                  Hi! I&apos;m Reyna Mae (Ryn), I am 19 y/0 and a 2nd-year BSIT student at Asia Pacific College.        
                </p>
              </section>
            }
          />

          <Route
            path="/hobbies"
            element={
              <section className="profile-card" style={{ margin: '2rem auto' }}>
                <h2 style={{ color: 'var(--card-title)' }}>🌿 My Hobbies 🐾</h2>
                <p style={{ marginTop: '0.75rem', lineHeight: '1.6' }}>
                  I love spending time with my cats, hanging out
                  with friends, catching up on sleep, and playing games.
                </p>
              </section>
            }
          />

          <Route
            path="/projects"
            element={
              <section className="projects-section">
                <div className="projects-header">
                  <h1>🌿 MY PROJECTS 🐾</h1>
                  <p>Select a project card below to inspect its details and tech stack.</p>
                </div>

                <hr className="projects-divider" />

                <div className="filter-bar">
                  <button
                    className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
                    onClick={() => handleFilterChange('ALL')}
                  >
                    ALL PROJECTS
                  </button>
                  <button
                    className={`filter-btn ${filter === 'COMPLETED' ? 'active' : ''}`}
                    onClick={() => handleFilterChange('COMPLETED')}
                  >
                    COMPLETED ONLY
                  </button>
                  {isPending && <span> Filtering...</span>}
                </div>

                <div className="project-grid">
                  {filteredProjects.map((proj) => (
                    <LoggedProjectCard
                      key={proj.id}
                      {...proj}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </section>
            }
          />

          <Route path="/gallery" element={<Gallery />} />

          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Cottage Guestbook...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <ResourceCredits />

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
