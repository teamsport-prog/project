import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
    newsletter: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Please enter your name.';
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters long.';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Please enter your email.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        tempErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please type a message.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Your message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // POST form data to https://httpbin.org/post
    fetch('https://httpbin.org/post', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network connection issue.');
        }
        return res.json();
      })
      .then((data) => {
        console.log('Submission Response:', data);
        setSubmitStatus('success');
        setIsSubmitting(false);
        // Reset form fields
        setFormData({
          name: '',
          email: '',
          subject: 'General Inquiry',
          message: '',
          newsletter: false,
        });
      })
      .catch((err) => {
        console.error('Error submitting form:', err);
        setSubmitStatus('error');
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact-section" style={styles.section}>
      <div className="grid-layout" style={styles.container}>
        {/* Contact Info / Sci-Fi Text */}
        <div style={styles.infoArea}>
          <h2 className="font-space text-gradient" style={styles.heading}>
            Transmission Terminal
          </h2>
          <p style={styles.description}>
            Have questions about planetary telemetry, distance variables, or orbital paths? Establish a connection with our science division using the contact form.
          </p>
          <div style={styles.contactDetails}>
            <div style={styles.contactItem}>
              <span style={styles.contactIcon}>📍</span>
              <div>
                <h4 className="font-space" style={styles.itemTitle}>Mission Control</h4>
                <p style={styles.itemText}>TS Academy Cosmic Division, Earth Orbit</p>
              </div>
            </div>
            <div style={styles.contactItem}>
              <span style={styles.contactIcon}>✉️</span>
              <div>
                <h4 className="font-space" style={styles.itemTitle}>Subspace Frequency</h4>
                <p style={styles.itemText}>telemetry@tsacademyonline.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* The Form Panel */}
        <div style={styles.formArea} className="glass-panel">
          <form onSubmit={handleSubmit} style={styles.form} noValidate>
            <div style={styles.formGroup}>
              <label style={styles.label} className="font-space">Commander's Name *</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                style={{ ...styles.input, borderColor: errors.name ? '#f87171' : 'rgba(255, 255, 255, 0.1)' }}
                placeholder="Alex Mercer"
              />
              {errors.name && <p className="error-text">❌ {errors.name}</p>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label} className="font-space">Subspace Email *</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                style={{ ...styles.input, borderColor: errors.email ? '#f87171' : 'rgba(255, 255, 255, 0.1)' }}
                placeholder="alex@orbit.com"
              />
              {errors.email && <p className="error-text">❌ {errors.email}</p>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label} className="font-space">Transmission Topic</label>
              <select 
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                style={styles.select}
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Data Telemetry Error">Data Telemetry Error</option>
                <option value="Astrophysics Question">Astrophysics Question</option>
                <option value="Academy Partnership">Academy Partnership</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label} className="font-space">Message Payload *</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                style={{ ...styles.textarea, borderColor: errors.message ? '#f87171' : 'rgba(255, 255, 255, 0.1)' }}
                placeholder="Enter details of your cosmic transmission here..."
              />
              {errors.message && <p className="error-text">❌ {errors.message}</p>}
            </div>

            <div style={styles.checkboxGroup}>
              <input 
                type="checkbox" 
                id="newsletter" 
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleInputChange}
                style={styles.checkbox}
              />
              <label htmlFor="newsletter" style={styles.checkboxLabel}>
                Subscribe to weekly interstellar news and astronomical logs.
              </label>
            </div>

            <button 
              type="submit" 
              className="glass-button cyan" 
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'BROADCASTING PAYLOAD...' : 'TRANSMIT MESSAGE'}
            </button>
          </form>
        </div>
      </div>

      {/* Success/Error Dialog Notification */}
      {submitStatus && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal} className="glass-panel">
            <h3 className="font-space" style={{ 
              color: submitStatus === 'success' ? 'var(--accent-cyan)' : '#f87171',
              marginBottom: '16px',
              fontSize: '1.5rem',
            }}>
              {submitStatus === 'success' ? '📡 Transmission Successful!' : '⚠️ Broadcast Failed'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '24px' }}>
              {submitStatus === 'success' 
                ? 'Your subspace communication payload has been beamed to TS Academy Mission Control. Standby for feedback.' 
                : 'Unable to route message through subspace relays. Please check your network and try transmitting again.'}
            </p>
            <button 
              className="glass-button" 
              onClick={() => setSubmitStatus(null)}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 0',
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center',
  },
  infoArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  heading: {
    fontSize: '2.5rem',
    fontWeight: '800',
    lineHeight: '1.2',
  },
  description: {
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    fontSize: '1.1rem',
  },
  contactDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    marginTop: '16px',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
  },
  contactIcon: {
    fontSize: '1.8rem',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    padding: '8px 12px',
  },
  itemTitle: {
    fontSize: '1.1rem',
    color: '#fff',
    marginBottom: '4px',
  },
  itemText: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
  },
  formArea: {
    padding: '36px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    fontWeight: '600',
  },
  input: {
    padding: '12px 16px',
    borderRadius: '8px',
    background: 'rgba(2, 6, 23, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    padding: '12px 16px',
    borderRadius: '8px',
    background: 'rgba(2, 6, 23, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    cursor: 'pointer',
  },
  textarea: {
    padding: '12px 16px',
    borderRadius: '8px',
    background: 'rgba(2, 6, 23, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    resize: 'vertical',
  },
  checkboxGroup: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
  },
  checkbox: {
    marginTop: '3px',
    cursor: 'pointer',
  },
  checkboxLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
    cursor: 'pointer',
    userSelect: 'none',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(2, 6, 23, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    padding: '24px',
    backdropFilter: 'blur(8px)',
  },
  modal: {
    maxWidth: '450px',
    width: '100%',
    padding: '36px',
    textAlign: 'center',
  },
};

// CSS inputs focus styling
const styleEl = document.createElement('style');
styleEl.innerHTML += `
  #contact-section form input:focus,
  #contact-section form select:focus,
  #contact-section form textarea:focus {
    border-color: var(--accent-cyan) !important;
    box-shadow: 0 0 10px rgba(6, 182, 212, 0.15);
  }
  @media (max-width: 968px) {
    #contact-section div[style*="grid-template-columns"] {
      grid-template-columns: 1fr !important;
      gap: 50px !important;
    }
    #contact-section h2 {
      font-size: 1.8rem !important;
    }
  }
`;
document.head.appendChild(styleEl);
