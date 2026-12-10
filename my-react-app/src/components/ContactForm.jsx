import React, { useState, useRef, forwardRef } from 'react';

const CottageInput = forwardRef(({ label, ...props }, ref) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontWeight: 700 }}>
    {label}
    <input ref={ref} {...props} />
  </label>
));

const ContactForm = () => {
  const nameInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    catCompanion: 'Sleepy Calico 🐈',
    cozinessRating: '5 - Purrfect!',
    subscribeTeaNotes: true,
    message: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `🐾 Thank you for signing Reyna's Cottage Guestbook, ${formData.name}!\n` +
      `Cat Companion: ${formData.catCompanion}\n` +
      `Cozy Rating: ${formData.cozinessRating}\n` +
      `Tea Newsletter: ${formData.subscribeTeaNotes ? 'Yes 🍵' : 'No'}\n` +
      `Note: "${formData.message}"`
    );
    setFormData({
      name: '',
      catCompanion: 'Sleepy Calico 🐈',
      cozinessRating: '5 - Purrfect!',
      subscribeTeaNotes: true,
      message: '',
    });
  };

  return (
    <section className="guestbook-card">
      <h2 style={{ color: 'var(--card-title)', textAlign: 'center' }}>
        🌿 COTTAGE GUESTBOOK &amp; VISITOR SURVEY 🐾
      </h2>
      <p style={{ textAlign: 'center', marginTop: '0.4rem', fontSize: '0.92rem' }}>
        Leave a note, pick your cottage cat, and rate the coziness!
      </p>

      <div style={{ textAlign: 'center', marginTop: '0.75rem' }}>
        <button
          type="button"
          className="view-details-btn"
          onClick={() => nameInputRef.current && nameInputRef.current.focus()}
        >
          ✍️ Focus Name Input
        </button>
      </div>

      <form className="guestbook-form" onSubmit={handleSubmit}>
        <CottageInput
          ref={nameInputRef}
          label="Your Name / Nickname:"
          type="text"
          name="name"
          placeholder="e.g., Mochi"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>
          Pick Your Cottage Cat Companion:
          <select name="catCompanion" value={formData.catCompanion} onChange={handleChange}>
            <option value="Sleepy Calico 🐈">Sleepy Calico 🐈</option>
            <option value="Cozy Ginger Cat 🧡">Cozy Ginger Cat 🧡</option>
            <option value="Garden Tuxedo Cat 🌿">Garden Tuxedo Cat 🌿</option>
            <option value="Cottage Cream Kitten 🍵">Cottage Cream Kitten 🍵</option>
          </select>
        </label>

        <fieldset style={{ border: '1.5px dashed var(--border)', borderRadius: '10px', padding: '0.75rem' }}>
          <legend style={{ padding: '0 0.4rem', fontWeight: 700 }}>How cozy is this portfolio?</legend>
          {['5 - Purrfect!', '4 - Very Cozy', '3 - Warm & Nice'].map((option) => (
            <label
              key={option}
              style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem', fontWeight: 500, marginTop: '0.3rem' }}
            >
              <input
                type="radio"
                name="cozinessRating"
                value={option}
                checked={formData.cozinessRating === option}
                onChange={handleChange}
              />
              {option}
            </label>
          ))}
        </fieldset>

        <label style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <input
            type="checkbox"
            name="subscribeTeaNotes"
            checked={formData.subscribeTeaNotes}
            onChange={handleChange}
          />
          Send me virtual cottage cat &amp; tea notes 🍵
        </label>

        <label>
          Leave a Comment / Guestbook Note:
          <textarea
            name="message"
            rows="3"
            placeholder="Write a sweet message..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="btn-primary">
          🐾 Submit Guestbook Survey
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
