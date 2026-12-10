import React, { useState, useRef } from 'react';

const ContactForm = () => {
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    catCompanion: 'Sleepy Calico 🐈',
    coziness: '5 - Purrfect!',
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

  return (
    <section className="guestbook-card">
      <div className="guestbook-header">
        <h2>🌿 GUESTBOOK &amp; VISITOR SURVEY 🐾</h2>
        <p>Leave a note, pick your cottage cat, and rate the coziness!</p>
        <button type="button" onClick={handleFocus} className="focus-btn">
          ✍️ Focus Name Input
        </button>
      </div>

      <form onSubmit={handleSubmit} className="guestbook-form">
        <div className="form-group">
          <label htmlFor="guest-name">Your Name / Nickname:</label>
          <input
            id="guest-name"
            ref={nameInputRef}
            type="text"
            name="name"
            placeholder="e.g., Ryn"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="cat-companion">Pick Your Cat Companion:</label>
          <select
            id="cat-companion"
            name="catCompanion"
            value={formData.catCompanion}
            onChange={handleChange}
          >
            <option value="Sleepy Calico 🐈">Sleepy Oreo 🐈</option>
            <option value="Chubby Orange Tabby 🍊">Chubby Orange Mochi 🍊</option>
            <option value="Tuxedo Tea Master 🍵">Mavin Tea Master 🍵</option>
          </select>
        </div>

        <fieldset className="coziness-fieldset">
          <legend>How cozy is this portfolio?</legend>
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="coziness"
                value="5 - Purrfect!"
                checked={formData.coziness === '5 - Purrfect!'}
                onChange={handleChange}
              />
              <span>5 - Purrfect! 🐾</span>
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="coziness"
                value="4 - Very Cozy"
                checked={formData.coziness === '4 - Very Cozy'}
                onChange={handleChange}
              />
              <span>4 - Very Cozy ✨</span>
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="coziness"
                value="3 - Warm & Nice"
                checked={formData.coziness === '3 - Warm & Nice'}
                onChange={handleChange}
              />
              <span>3 - Warm &amp; Nice ☕</span>
            </label>
          </div>
        </fieldset>

        <div className="form-group">
          <label htmlFor="guest-comment">Leave a Comment / Guestbook Note:</label>
          <textarea
            id="guest-comment"
            name="comment"
            rows="4"
            placeholder="Write a sweet message..."
            value={formData.comment}
            onChange={handleChange}
            required
          />
        </div>

        <label className="checkbox-option">
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          <span>Send me virtual cottage cat &amp; tea notes 🍵</span>
        </label>

        <div>
          <button type="submit">🐾 Submit Guestbook Survey</button>
        </div>

        {submitted && (
          <div className="guestbook-success">
            🌿 Thank you, <strong>{formData.name || 'Friend'}</strong>! Your{' '}
            <strong>{formData.catCompanion}</strong> saved your note! 🐾
          </div>
        )}
      </form>
    </section>
  );
};

export default ContactForm;
