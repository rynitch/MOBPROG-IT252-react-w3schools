import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import Home from './pages/Home';
import withLogger from './hoc/withLogger';
import './styles/variables.scss';
import './styles/global.css';

// React Suspense (Lazy loading the Contact Form)
const ContactForm = lazy(() => import('./components/ContactForm'));

// Wrapping ProjectCard with our HOC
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
      title: "Personal Developer Portfolio",
      course: "MOBPROG",
      techStack: ["React", "React Router", "Sass", "CSS Modules"],
      isCompleted: false,
    },
  ];

  // Syncs ThemeContext with [data-theme='dark'] across html, body, and wrapper
  useEffect(() => {
    const theme = state.darkMode ? 'dark' : 'light';
    document.title = state.darkMode ? "Reyna's Portfolio (Dark)" : "Reyna's Portfolio (Light)";
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => filter === 'ALL' ? true : p.isCompleted);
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
      {/* Navigation with LegacyBadge beside your name */}
      <nav className={headerStyles.navbar}>
        <div className={headerStyles.brandGroup}>
          <Link to="/" className={headerStyles.brandName}>
            Reyna Mae Nicole Cristobal
          </Link>
          <LegacyBadge />
        </div>

        <div className={headerStyles.navLinks}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
          <button
            className="btn-primary"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            {state.darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* About Me Page */}
          <Route
            path="/about"
            element={
              <section className="project-card" style={{ maxWidth: '700px', margin: '2rem auto' }}>
                <h2>About Me</h2>
                <p style={{ marginTop: '0.75rem', lineHeight: '1.6' }}>
                  Hi! I&apos;m Reyna, a 2nd-year BSIT student at Asia Pacific College passionate about web development, UI/UX design, and building interactive applications.
                </p>
              </section>
            }
          />

          {/* Projects Page */}
          <Route
            path="/projects"
            element={
              <section className="projects-section">
                <div className="projects-header">
                  <h1>MY PROJECTS</h1>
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

          {/* Contact Page */}
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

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
