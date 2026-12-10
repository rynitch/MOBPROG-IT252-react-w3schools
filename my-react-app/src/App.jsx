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
          <Link to="/gallery">Gallery</Link>
          <button
            className="btn-primary"
            on
