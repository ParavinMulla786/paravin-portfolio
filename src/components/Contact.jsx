
import { useState } from 'react';
import './Contact.css';

const INITIAL_FORM = {
    name: '',
    email: '',
    subject: '',
    message: ''
};

const Contact = () => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [copyStatus, setCopyStatus] = useState('');

    const [status, setStatus] = useState({
        loading: false,
        message: '',
        type: ''
    });

    const isSuccess = status.type === 'success';
    const isError = status.type === 'error';

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const scriptURL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

        if (!scriptURL) {
            setStatus({
                loading: false,
                type: 'error',
                message: 'Contact form is not configured. Please email me directly.'
            });
            return;
        }

        setStatus({
            loading: true,
            message: '',
            type: ''
        });

        try {
            const form = new FormData();

            form.append('name', formData.name.trim());
            form.append('email', formData.email.trim());
            form.append('subject', formData.subject.trim());
            form.append('message', formData.message.trim());

            await fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors',
                body: form
            });

            setStatus({
                loading: false,
                type: 'success',
                message: 'Your request was sent to the configured form endpoint. The endpoint does not provide a confirmation response.'
            });

            setFormData(INITIAL_FORM);

        } catch (error) {
            console.error('Contact form error:', error);

            setStatus({
                loading: false,
                type: 'error',
                message: 'Oops! Something went wrong. Please try again or email me directly.'
            });
        }
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">

                <div className="contact-heading">
                    <span className="contact-eyebrow">
                        <i className="bx bx-message-rounded-dots" />
                        GET IN TOUCH
                    </span>

                    <h2 className="section-title">
                        Let's <span>Connect</span>
                    </h2>

                    <p className="contact-subtitle">
                        Looking for a MERN Stack Developer or have an
                        opportunity to discuss? Feel free to get in touch.
                        I'd love to connect!
                    </p>
                </div>

                <form
                    className="contact-form glass-card"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="contact-name">Your Name</label>

                        <input
                            id="contact-name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            autoComplete="name"
                            maxLength={100}
                            required
                            className="form-input"
                            disabled={status.loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-email">Your Email</label>

                        <input
                            id="contact-email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            autoComplete="email"
                            maxLength={254}
                            required
                            className="form-input"
                            disabled={status.loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-subject">Subject</label>

                        <input
                            id="contact-subject"
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="What would you like to discuss?"
                            maxLength={160}
                            required
                            className="form-input"
                            disabled={status.loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-message">Your Message</label>

                        <textarea
                            id="contact-message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            rows={6}
                            maxLength={5000}
                            required
                            className="form-input"
                            disabled={status.loading}
                        />
                    </div>

                    <div className="submit-btn-wrapper">
                        <button
                            type="submit"
                            className={`contact-submit-btn ${
                                status.loading ? 'is-sending' : ''
                            } ${isSuccess ? 'is-sent' : ''}`}
                            disabled={status.loading}
                        >
                            <span className="contact-submit-label">
                                {status.loading
                                    ? 'Sending...'
                                    : isSuccess
                                    ? 'Request Sent'
                                    : isError
                                    ? 'Try Again'
                                    : 'Send Message'}
                            </span>

                            <span
                                className="contact-submit-icon"
                                aria-hidden="true"
                            >
                                {status.loading ? (
                                    <span className="spinner" />
                                ) : isSuccess ? (
                                    <span className="checkmark">✓</span>
                                ) : isError ? (
                                    <span className="retry-icon">↺</span>
                                ) : (
                                    <span className="arrow-icon">→</span>
                                )}
                            </span>
                        </button>
                    </div>

                    {status.message && (
                        <div
                            className={`form-message ${status.type}`}
                            role="status"
                            aria-live="polite"
                        >
                            {status.message}
                        </div>
                    )}
                </form>

                <div className="contact-social-links">
                    <p>Or connect with me directly</p>

                    <div className="contact-social-items">
                        <a
                            href="mailto:paravinmulla2004@gmail.com?subject=Portfolio%20Contact&body=Hello%20Paravin,"
                            target="_self"
                        >
                            <i className="bx bx-envelope" />
                            Email
                        </a>

                        <a
                            href="https://github.com/ParavinMulla786"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="bx bxl-github" />
                            GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/paravin-mulla-bb2abb2b7/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="bx bxl-linkedin-square" />
                            LinkedIn
                        </a>
                    </div>

                    <button
                        type="button"
                        className="copy-email-btn"
                        onClick={async () => {
                            try {
                                await navigator.clipboard.writeText('paravinmulla2004@gmail.com');
                                setCopyStatus('Email address copied to clipboard.');
                            } catch {
                                setCopyStatus('Clipboard access was unavailable. Please copy the email address manually.');
                            }
                        }}
                    >
                        <i className="bx bx-copy" aria-hidden="true" />
                        Copy email address
                    </button>

                    {copyStatus && (
                        <p className="copy-email-status" role="status" aria-live="polite">
                            {copyStatus}
                        </p>
                    )}
                </div>

            </div>
        </section>
    );
};

export default Contact;
