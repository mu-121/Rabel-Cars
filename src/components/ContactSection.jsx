import React, { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill in all fields.");
      return;
    }
    setStatus("Thanks! We'll get back to you soon.");
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__content">
          <div className="contact__header">
            <div className="contact__badge">💬 GET IN TOUCH</div>
            <h2 className="contact__title">
              Ready to <span className="contact__accent">Level Up</span> Your
              Gaming?
            </h2>
            <p className="contact__subtitle">
              Have questions about our platform? Want to join our community?
              We'd love to hear from you and help you get started.
            </p>
          </div>

          <div className="contact__form-container">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label className="field__label" htmlFor="name">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="7"
                        r="4"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                    Name
                  </label>
                  <input
                    className="field__input"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="email">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <polyline
                        points="22,6 12,13 2,6"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                    Email
                  </label>
                  <input
                    className="field__input"
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="message">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  Message
                </label>
                <textarea
                  className="field__textarea"
                  id="message"
                  name="message"
                  placeholder="Tell us about your gaming needs, questions, or how we can help..."
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <div className="form-footer">
                <button className="contact__submit" type="submit">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <line
                      x1="22"
                      y1="2"
                      x2="11"
                      y2="13"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <polygon
                      points="22,2 15,22 11,13 2,9 22,2"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="currentColor"
                    />
                  </svg>
                  Send Message
                </button>

                {status && (
                  <div
                    className={`status ${
                      status.includes("Thanks")
                        ? "status--success"
                        : "status--error"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status}
                  </div>
                )}
              </div>
            </form>

            <div className="contact__info">
              <h3 className="contact__info-title">Quick Connect</h3>
              <div className="contact__links">
                <a href="#" className="contact__link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 11H1v4h8v8h4v-8h8v-4h-8V3H9v8z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  <span>Join Discord</span>
                </a>
                <a href="#" className="contact__link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  <span>Follow Twitter</span>
                </a>
                <a href="#" className="contact__link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  <span>Support Center</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
