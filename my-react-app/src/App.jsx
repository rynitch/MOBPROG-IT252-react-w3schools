import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import Home from './pages/Home';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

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
    { id: 1, title: "APC Shuttle Tracker", course: "MOBPROG", techStack: ["React Native", "Firebase"], isCompleted: true },
    { id: 2, title: "Makati Cafeteria Queue App", course: "WEBPROG", techStack: ["React", "Node.js"], isCompleted: false },
    { id: 3, title: "SoCIT Org Portal", course: "SYSARCH", techStack: ["React", "Sass"], isCompleted: true }
  ];

  // Syncs ThemeContext with [data-theme='dark'] in variables.scss
  useEffect(() => {
    document.title = state.darkMode ? "Reyna's Portfolio (Dark)" : "Reyna's Portfolio (Light)";
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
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
    <div style={{ minHeight: '100vh' }}>
      {/* Navigation using CSS Modules & your theme variables */}
      <nav className={headerStyles.navbar}>
        <Link to="/" className={headerStyles.brandName} style={{ textDecoration: 'none' }}>
          Reyna Mae Nicole Cristobal
        </Link>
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

      <LegacyBadge />

      <main className="container">
        <Routes>

          <Route path="/" element={<Home />} />

          {/* About Me Page */}
          <Route path="/about" element={
            <section className="project-card" style={{ maxWidth: '700px', margin: '2rem auto' }}>
              <h2>About Me</h2>
              <p style={{ marginTop: '0.75rem', lineHeight: '1.6' }}>
                Hi! I&apos;m Reyna, a 2nd-year BSIT student at Asia Pacific College passionate about web development, UI/UX design, and building interactive applications.
              </p>
            </section>
          } />

          {/* Projects Page */}
          <Route path="/projects" element={
            <>
              <div style={{ marginBottom: '1rem' }}>
                <button className="btn-primary" onClick={() => handleFilterChange('ALL')}>
                  All Projects
                </button>
                <button
                  className="btn-primary"
                  onClick={() => handleFilterChange('COMPLETED')}
                  style={{ marginLeft: '10px' }}
                >
                  Completed Only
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
            </>
          } />
         
          <Route path="/contact" element={
            <Suspense fallback={<div>Loading Contact Form...</div>}>
              <ContactForm />
            </Suspense>
          } />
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
