import React, { useState, useRef } from 'react';

const ContactForm = () => {
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    catCompanion: 'Sleepy Oreo 🍪',
    coziness: '5 - Purrfect! 🐾',
    comment: '',
    subscribe: true,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFocus = () => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const styles = {
    card: {
      maxWidth: '760px',
      margin: '1.5rem auto',
      backgroundColor: 'var(--card-bg)',
      color: 'var(--card-text)',
      border: '3px dashed var(--border)',
      borderRadius: '24px',
      padding: '2.25rem 2rem',
      boxShadow: '0 12px 28px rgba(74, 55, 40, 0.2)',
    },
    header: {
      textAlign: 'center',
      paddingBottom: '1.25rem',
      marginBottom: '1.5rem',
      borderBottom: '2px dashed var(--border)',
    },
    stamp: {
      display: 'inline-block',
      padding: '0.25rem 0.75rem',
      border: '2px dashed var(--border)',
      borderRadius: '8px',
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.08em',
      marginBottom: '0.6rem',
      backgroundColor: 'rgba(253, 248, 242, 0.14)',
    },
    title: {
      color: 'var(--card-title)',
      fontSize: '1.55rem',
      marginBottom: '0.35rem',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
      textAlign: 'left',
    },
    row: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '1.25rem',
    },
    field: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.45rem',
    },
    label: {
      fontWeight: 700,
      fontSize: '0.95rem',
    },
    input: {
      width: '100%',
      padding: '0.75rem 0.95rem',
      borderRadius: '12px',
      border: '2px solid var(--border)',
      backgroundColor: '#fdf8f2',
      color: '#4a3728',
      fontFamily: 'inherit',
      fontSize: '0.95rem',
    },
    pillGroup: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.75rem',
    },
    pill: (isSelected) => ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.45rem',
      padding: '0.55rem 1rem',
      borderRadius: '20px',
      border: '2px solid var(--border)',
      backgroundColor: isSelected ? 'var(--btn-bg)' : 'rgba(253, 248, 242, 0.14)',
      color: isSelected ? 'var(--btn-text)' : 'inherit',
      cursor: 'pointer',
      fontWeight: 700,
      fontSize: '0.9rem',
    }),
    footer: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '1rem',
      paddingTop: '0.5rem',
    },
    checkLabel: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.55rem',
      fontWeight: 700,
      cursor: 'pointer',
    },
    success: {
      padding: '0.9rem 1.1rem',
      borderRadius: '14px',
      border: '2px dashed var(--border)',
      backgroundColor: '#fdf8f2',
      color: '#4a3728',
      textAlign: 'center',
    },
  };

  return (
    <section style={styles.card}>
      <div style={styles.header}>
        <span style={styles.stamp}>📮 COTTAGE POST</span>
        <h2 style={styles.title}>🌿 GUESTBOOK &amp; VISITOR SURVEY 🐾</h2>
        <p>Leave a note, pick your cottage cat, and rate the coziness!</p>
        <button
          type="button"
          onClick={handleFocus}
          style={{ marginTop: '0.85rem', borderRadius: '20px', fontSize: '0.8rem', padding: '0.45rem 1rem' }}
        >
          ✍️ Focus Name Input
        </button>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.row}>
          <div style={styles.field}>
            <label htmlFor="guest-name" style={styles.label}>
              Your Name / Nickname
            </label>
            <input
              id="guest-name"
              ref={nameInputRef}
              type="text"
              name="name"
              placeholder="e.g., Ryn"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="cat-companion" style={styles.label}>
              Pick Your Cat Companion
            </label>
            <select
              id="cat-companion"
              name="catCompanion"
              value={formData.catCompanion}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="Sleepy Oreo 🍪">Sleepy Oreo 🍪</option>
              <option value="Chubby Orange Tabby 🍊">Chubby Orange Tabby 🍊</option>
              <option value="Tuxedo Tea Master 🍵">Tuxedo Tea Master 🍵</option>
              <option value="Fluffy Calico 🐈">Fluffy Calico 🐈</option>
            </select>
          </div>
        </div>

        <div style={styles.field}>
          <span style={styles.label}>How cozy is this portfolio?</span>
          <div style={styles.pillGroup}>
            {['5 - Purrfect! 🐾', '4 - Very Cozy ✨', '3 - Warm & Nice ☕'].map((option) => (
              <label key={option} style={styles.pill(formData.coziness === option)}>
                <input
                  type="radio"
                  name="coziness"
                  value={option}
                  checked={formData.coziness === option}
                  onChange={handleChange}
                  style={{ accentColor: '#fdf8f2', margin: 0, cursor: 'pointer' }}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div style={styles.field}>
          <label htmlFor="guest-comment" style={styles.label}>
            Leave a Comment / Guestbook Note
          </label>
          <textarea
            id="guest-comment"
            name="comment"
            rows="4"
            placeholder="Write a sweet message..."
            value={formData.comment}
            onChange={handleChange}
            style={{ ...styles.input, minHeight: '115px', resize: 'vertical' }}
            required
          />
        </div>

        <div style={styles.footer}>
          <label style={styles.checkLabel}>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
              style={{ width: '18px', height: '18px', accentColor: 'var(--btn-bg)', cursor: 'pointer' }}
            />
            <span>Send me virtual cottage cat &amp; tea notes 🍵</span>
          </label>

          <button
            type="submit"
            style={{ marginTop: 0, padding: '0.7rem 1.4rem', borderRadius: '20px', fontSize: '0.95rem' }}
          >
            🐾 Submit Guestbook Survey
          </button>
        </div>

        {submitted && (
          <div style={styles.success}>
            🌿 Postcard stamped! Thanks <strong>{formData.name || 'Friend'}</strong> —{' '}
            <strong>{formData.catCompanion}</strong> delivered your note! 🐾
          </div>
        )}
      </form>
    </section>
  );
};

export default ContactForm;
