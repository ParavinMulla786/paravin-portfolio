
import { useState, useEffect, useMemo } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';
import './Hero.css';
import mainimg from '../assets/main-img.webp';

const roles = [
    'MERN Stack Developer',
    'React.js Developer',
    'Full Stack Developer',
    'Software Developer'
];

const Hero = () => {
    const projectsBtnRef = useMagnetic(0.3);
    const contactBtnRef = useMagnetic(0.3);

    const [currentRole, setCurrentRole] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    // Generate stable particle positions only once
    const particles = useMemo(() => (
        Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: `${(i * 37) % 100}%`,
            delay: `${(i * 0.73) % 5}s`,
            duration: `${15 + ((i * 1.37) % 10)}s`
        }))
    ), []);

    // Typing animation
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const role = roles[currentRole];

        if (prefersReducedMotion) {
            setDisplayText(role);
            return;
        }

        let timeout;

        if (!isDeleting && displayText.length < role.length) {
            timeout = setTimeout(() => {
                setDisplayText(role.slice(0, displayText.length + 1));
            }, 85);
        } else if (!isDeleting && displayText.length === role.length) {
            timeout = setTimeout(() => {
                setIsDeleting(true);
            }, 1400);
        } else if (isDeleting && displayText.length > 0) {
            timeout = setTimeout(() => {
                setDisplayText(role.slice(0, displayText.length - 1));
            }, 45);
        } else {
            timeout = setTimeout(() => {
                setIsDeleting(false);
                setCurrentRole((prev) => (prev + 1) % roles.length);
            }, 100);
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, currentRole]);

    return (
        <section id="home" className="hero">

            {/* Floating Particles */}
            <div className="hero-particles" aria-hidden="true">
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="hero-particle"
                        style={{
                            left: particle.left,
                            animationDelay: particle.delay,
                            animationDuration: particle.duration
                        }}
                    />
                ))}
            </div>

            <div className="container">
                <div className="hero-content">

                    {/* Profile Image */}
                    <div className="hero-image-container fade-in">
                        <div className="hero-image-wrapper">
                            <img
                                src={mainimg}
                                alt="Paravin Mulla, MERN Stack Developer"
                                className="hero-image"
                                loading="eager"
                                fetchpriority="high"
                                decoding="async"
                            />

                            <div className="image-glow" />
                        </div>

                        {/* Social Links */}
                        <div className="hero-socials">

                            <a
                                href="mailto:paravinmulla2004@gmail.com"
                                className="social-link"
                                aria-label="Send email"
                            >
                                <i className="bx bx-envelope" aria-hidden="true" />
                            </a>

                            <a
                                href="https://github.com/ParavinMulla786"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                                aria-label="GitHub profile"
                            >
                                <i className="bx bxl-github" aria-hidden="true" />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/paravin-mulla-bb2abb2b7/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                                aria-label="LinkedIn profile"
                            >
                                <i className="bx bxl-linkedin-square" aria-hidden="true" />
                            </a>

                        </div>
                    </div>

                    {/* Hero Text */}
                    <div className="hero-text">

                        <h1 className="hero-title slide-in-right">
                            Hi, I'm <span className="gradient-text">Paravin</span>
                        </h1>

                        <h2
                            className="hero-subtitle slide-in-right"
                            style={{ animationDelay: '0.2s' }}
                            aria-label={roles[currentRole]}
                        >
                            <span className="typed-text" aria-hidden="true">
                                {displayText}
                            </span>

                            <span className="cursor" aria-hidden="true">
                                |
                            </span>
                        </h2>

                        <p
                            className="hero-description slide-in-right"
                            style={{ animationDelay: '0.4s' }}
                        >
                            Computer Science graduate and MERN Stack Developer
                            passionate about building responsive web applications,
                            developing REST APIs, and creating practical full-stack
                            solutions.
                        </p>

                        {/* CTA Buttons */}
                        <div
                            className="hero-buttons slide-in-right"
                            style={{ animationDelay: '0.6s' }}
                        >

                            <a
                                ref={projectsBtnRef}
                                href="#projects"
                                className="btn btn-primary"
                            >
                                <i className="bx bx-folder-open" aria-hidden="true" />
                                View Projects
                            </a>

                            <a
                                ref={contactBtnRef}
                                href="#contact"
                                className="btn btn-secondary"
                            >
                                <i className="bx bx-envelope" aria-hidden="true" />
                                Contact Me
                            </a>

                        </div>

                        <a
                            className="hero-resume-link"
                            href="/resume.pdf"
                            download
                        >
                            <i className="bx bx-download" aria-hidden="true" />
                            Download Resume
                        </a>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="scroll-indicator" aria-hidden="true">
                <div className="mouse">
                    <div className="wheel" />
                </div>

                <p>Scroll Down</p>
            </div>

        </section>
    );
};

export default Hero;