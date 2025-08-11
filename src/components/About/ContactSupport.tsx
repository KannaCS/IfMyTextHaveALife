'use client';

import React, { useRef, useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { gsap } from 'gsap';

export function ContactSupport() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(sectionRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.1 }
      );
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitMessage('Thank you for your message! We\'ll get back to you soon.');
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    }, 2000);
  };

  const faqItems = [
    {
      question: "How do I navigate through the story?",
      answer: "Use the chapter navigation in the sidebar, or follow the story sequentially using the next/previous buttons. You can also bookmark specific moments and return to them later."
    },
    {
      question: "Can I control the animation speed?",
      answer: "Yes! Go to Settings and adjust the animation speed to your preference. You can also enable 'Reduced Motion' for a calmer experience."
    },
    {
      question: "Is the story suitable for children?",
      answer: "Absolutely! The story is family-friendly and designed to be educational about typography and creativity. It's perfect for readers of all ages."
    },
    {
      question: "How do I save my reading progress?",
      answer: "Your progress is automatically saved as you read. You can see your progress in the sidebar and resume from where you left off anytime."
    },
    {
      question: "Can I share specific moments from the story?",
      answer: "Yes! Each scene has a unique URL that you can share. Look for the share button during reading to get a direct link to that moment."
    },
    {
      question: "What accessibility features are available?",
      answer: "We support keyboard navigation, screen readers, high contrast mode, customizable font sizes, and reduced motion preferences. Check the Settings panel for all options."
    }
  ];

  const contactMethods = [
    {
      method: "Email Support",
      contact: "hello@ifmytexthavealife.com",
      description: "For general inquiries, technical issues, or feedback",
      icon: "📧",
      responseTime: "Usually within 24 hours"
    },
    {
      method: "Bug Reports",
      contact: "bugs@ifmytexthavealife.com",
      description: "Found a bug or technical issue? Let us know!",
      icon: "🐛",
      responseTime: "Priority response within 12 hours"
    },
    {
      method: "Educational Use",
      contact: "educators@ifmytexthavealife.com",
      description: "Questions about using this in educational settings",
      icon: "🎓",
      responseTime: "Within 2-3 business days"
    },
    {
      method: "Press & Media",
      contact: "press@ifmytexthavealife.com", 
      description: "Media inquiries and interview requests",
      icon: "📰",
      responseTime: "Within 1-2 business days"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="contact-support"
      role="region"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="header">
          <h1 id="contact-title" className="main-title">
            <InteractiveText
              text="Contact & Support"
              characters={['space-librarian', 'serif-elder']}
              className="title-animated"
              emotionalState="helpful"
              autoPlay={true}
            />
          </h1>
          <p className="subtitle">
            We're here to help! Whether you have questions, feedback, or need technical support
          </p>
        </div>

        <div className="contact-methods">
          <h2 className="section-title">
            <span className="title-icon">📞</span>
            Get In Touch
          </h2>
          <div className="methods-grid">
            {contactMethods.map((method, index) => (
              <div key={index} className="method-card">
                <div className="method-header">
                  <span className="method-icon" role="img" aria-hidden="true">{method.icon}</span>
                  <h3 className="method-title">{method.method}</h3>
                </div>
                <p className="method-description">{method.description}</p>
                <a 
                  href={`mailto:${method.contact}`} 
                  className="method-contact"
                  aria-label={`Send email to ${method.contact}`}
                >
                  {method.contact}
                </a>
                <p className="response-time">
                  <span className="time-label">Response time:</span> {method.responseTime}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form-section">
          <h2 className="section-title">
            <span className="title-icon">✉️</span>
            Send Us A Message
          </h2>
          <div className="form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                    aria-describedby="name-help"
                  />
                  <p id="name-help" className="form-help">How should we address you?</p>
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                    aria-describedby="email-help"
                  />
                  <p id="email-help" className="form-help">We'll use this to respond to you</p>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="form-select"
                  aria-describedby="subject-help"
                >
                  <option value="general">General Inquiry</option>
                  <option value="technical">Technical Support</option>
                  <option value="feedback">Feedback & Suggestions</option>
                  <option value="bug">Bug Report</option>
                  <option value="educational">Educational Use</option>
                  <option value="press">Press & Media</option>
                </select>
                <p id="subject-help" className="form-help">Help us route your message to the right team</p>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows={6}
                  required
                  aria-describedby="message-help"
                  placeholder="Tell us what's on your mind..."
                ></textarea>
                <p id="message-help" className="form-help">Be as detailed as you'd like</p>
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
                aria-describedby="submit-status"
              >
                <span className="button-icon">
                  {isSubmitting ? '⏳' : '📤'}
                </span>
                <span className="button-text">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
              </button>

              {submitMessage && (
                <div 
                  id="submit-status"
                  className="submit-message"
                  role="status"
                  aria-live="polite"
                >
                  {submitMessage}
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="faq-section">
          <h2 className="section-title">
            <span className="title-icon">❓</span>
            Frequently Asked Questions
          </h2>
          <div className="faq-grid">
            {faqItems.map((faq, index) => (
              <details key={index} className="faq-item">
                <summary className="faq-question">
                  <span className="question-text">{faq.question}</span>
                  <span className="expand-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div className="community">
          <div className="community-content">
            <h2 className="community-title">Join Our Community</h2>
            <p className="community-description">
              Connect with other readers, share your favorite moments, and get updates about new features and story developments.
            </p>
            <div className="community-links">
              <a href="#" className="community-link" aria-label="Follow us on Twitter">
                <span className="link-icon">🐦</span>
                <span>Twitter</span>
              </a>
              <a href="#" className="community-link" aria-label="Join our Discord server">
                <span className="link-icon">💬</span>
                <span>Discord</span>
              </a>
              <a href="#" className="community-link" aria-label="Subscribe to our newsletter">
                <span className="link-icon">📬</span>
                <span>Newsletter</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-support {
          padding: 60px 0;
          background: #f8f9fa;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 60px;
        }

        .main-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        :global(.title-animated) {
          color: #27ae60 !important;
        }

        .subtitle {
          font-size: 1.25rem;
          color: #6c757d;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-icon {
          font-size: 1.75rem;
        }

        /* Contact Methods */
        .contact-methods {
          margin-bottom: 80px;
        }

        .methods-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .method-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .method-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        }

        .method-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .method-icon {
          font-size: 1.5rem;
        }

        .method-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }

        .method-description {
          font-size: 0.95rem;
          color: #6c757d;
          margin-bottom: 12px;
          line-height: 1.5;
        }

        .method-contact {
          display: block;
          color: #27ae60;
          text-decoration: none;
          font-weight: 500;
          margin-bottom: 8px;
          transition: color 0.3s ease;
        }

        .method-contact:hover {
          color: #219a52;
          text-decoration: underline;
        }

        .response-time {
          font-size: 0.85rem;
          color: #6c757d;
          margin: 0;
        }

        .time-label {
          font-weight: 500;
        }

        /* Contact Form */
        .contact-form-section {
          margin-bottom: 80px;
        }

        .form-container {
          background: white;
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .contact-form {
          max-width: 600px;
          margin: 0 auto;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 24px;
        }

        .form-group {
          margin-bottom: 24px;
        }

        .form-label {
          display: block;
          font-size: 1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 8px;
        }

        .form-input,
        .form-select,
        .form-textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          font-size: 1rem;
          color: #495057;
          background: white;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus {
          border-color: #27ae60;
          outline: none;
          box-shadow: 0 0 0 3px rgba(39, 174, 96, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .form-help {
          font-size: 0.85rem;
          color: #6c757d;
          margin-top: 4px;
          margin-bottom: 0;
        }

        .submit-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 16px 24px;
          background: #27ae60;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.125rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-button:hover:not(:disabled) {
          background: #219a52;
          transform: translateY(-1px);
        }

        .submit-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .button-icon {
          font-size: 1.25rem;
        }

        .submit-message {
          margin-top: 16px;
          padding: 12px;
          background: #d4edda;
          color: #155724;
          border-radius: 8px;
          text-align: center;
          font-weight: 500;
        }

        /* FAQ Section */
        .faq-section {
          margin-bottom: 80px;
        }

        .faq-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
        }

        .faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          font-size: 1.125rem;
          font-weight: 600;
          color: #2c3e50;
          cursor: pointer;
          transition: background-color 0.3s ease;
          list-style: none;
        }

        .faq-question:hover {
          background: #f8f9fa;
        }

        .faq-question::-webkit-details-marker {
          display: none;
        }

        .expand-icon {
          font-size: 1.5rem;
          font-weight: 300;
          transition: transform 0.3s ease;
        }

        .faq-item[open] .expand-icon {
          transform: rotate(45deg);
        }

        .faq-answer {
          padding: 0 24px 20px;
          border-top: 1px solid #f1f3f4;
        }

        .faq-answer p {
          font-size: 1rem;
          line-height: 1.6;
          color: #495057;
          margin: 16px 0 0;
        }

        /* Community Section */
        .community {
          background: linear-gradient(135deg, #27ae60, #2ecc71);
          border-radius: 16px;
          color: white;
          padding: 48px 32px;
          text-align: center;
        }

        .community-title {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .community-description {
          font-size: 1.125rem;
          line-height: 1.6;
          margin-bottom: 32px;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .community-links {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .community-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: rgba(255, 255, 255, 0.2);
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 8px;
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .community-link:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .link-icon {
          font-size: 1.1rem;
        }

        /* Dark theme */
        :global(.theme-dark) .contact-support {
          background: #2a2a2a;
        }

        :global(.theme-dark) .main-title,
        :global(.theme-dark) .section-title {
          color: #ededed;
        }

        :global(.theme-dark) .subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .method-card,
        :global(.theme-dark) .form-container,
        :global(.theme-dark) .faq-item {
          background: #495057;
        }

        :global(.theme-dark) .method-title {
          color: #ededed;
        }

        :global(.theme-dark) .method-description,
        :global(.theme-dark) .response-time {
          color: #ced4da;
        }

        :global(.theme-dark) .form-label {
          color: #ededed;
        }

        :global(.theme-dark) .form-input,
        :global(.theme-dark) .form-select,
        :global(.theme-dark) .form-textarea {
          background: #6c757d;
          border-color: #6c757d;
          color: #ededed;
        }

        :global(.theme-dark) .form-help {
          color: #adb5bd;
        }

        :global(.theme-dark) .faq-question {
          color: #ededed;
        }

        :global(.theme-dark) .faq-question:hover {
          background: #6c757d;
        }

        :global(.theme-dark) .faq-answer {
          border-top-color: #6c757d;
        }

        :global(.theme-dark) .faq-answer p {
          color: #ced4da;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .contact-support {
            padding: 40px 0;
          }

          .container {
            padding: 0 16px;
          }

          .main-title {
            font-size: clamp(1.5rem, 6vw, 2.5rem);
          }

          .subtitle {
            font-size: 1.125rem;
          }

          .section-title {
            font-size: 1.5rem;
          }

          .methods-grid {
            grid-template-columns: 1fr;
          }

          .form-container {
            padding: 24px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .community {
            padding: 32px 24px;
          }

          .community-links {
            flex-direction: column;
            align-items: center;
          }

          .community-link {
            width: 100%;
            max-width: 200px;
            justify-content: center;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .method-card,
          .submit-button,
          .community-link {
            transition: none;
          }

          .method-card:hover,
          .submit-button:hover,
          .community-link:hover {
            transform: none;
          }

          .expand-icon {
            transition: none;
          }
        }

        /* Focus styles */
        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus,
        .submit-button:focus,
        .community-link:focus,
        .method-contact:focus {
          outline: 2px solid #27ae60;
          outline-offset: 2px;
        }

        :global(.theme-dark) .form-input:focus,
        :global(.theme-dark) .form-select:focus,
        :global(.theme-dark) .form-textarea:focus,
        :global(.theme-dark) .submit-button:focus,
        :global(.theme-dark) .community-link:focus,
        :global(.theme-dark) .method-contact:focus {
          outline-color: #ededed;
        }
      `}</style>
    </section>
  );
}

export default ContactSupport;