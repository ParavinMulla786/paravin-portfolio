
import { useEffect, useRef, useState } from 'react';
import { TOOLS_URL } from '../constants';
import './Footer.css';

/* Animated Pixel Pet Character */
const PixelPet = () => {
    const petRef = useRef(null);
    const frameRef = useRef(0);

    const [frame, setFrame] = useState(0);

    useEffect(() => {
        const pet = petRef.current;
        if (!pet) return;

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (prefersReducedMotion) return;

        let animationId;
        let lastTime = 0;
        let lastFrameTime = 0;

        let position = 10;
        let direction = 1;

        const SPEED = 0.018;
        const FRAME_INTERVAL = 200;

        const tick = (time) => {
            if (!lastTime) lastTime = time;

            const dt = Math.min(time - lastTime, 32);
            lastTime = time;

            if (document.hidden) {
                animationId = requestAnimationFrame(tick);
                return;
            }

            position += direction * SPEED * dt;

            if (position >= 88) {
                position = 88;
                direction = -1;
            }

            if (position <= 2) {
                position = 2;
                direction = 1;
            }

            pet.style.left = `${position}%`;
            pet.classList.toggle('flip', direction === -1);

            if (time - lastFrameTime >= FRAME_INTERVAL) {
                frameRef.current = (frameRef.current + 1) % 2;
                setFrame(frameRef.current);
                lastFrameTime = time;
            }

            animationId = requestAnimationFrame(tick);
        };

        animationId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <div
            ref={petRef}
            className={`pixel-pet frame-${frame}`}
            style={{ left: '10%' }}
            title="Keep learning and building!"
            aria-hidden="true"
        >
            <div className="pet-sprite" />
        </div>
    );
};

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            {/* Animated Pixel Pet */}
            <div className="pet-runway">
                <PixelPet />
            </div>

            <div className="container">
                <div className="footer-content">

                    {/* Brand */}
                    <div className="footer-brand">
                        <h2 className="footer-logo gradient-text">
                            Paravin
                        </h2>

                        <p>
                            MERN Stack Developer passionate about building
                            responsive, user-friendly and practical web applications.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h3>Quick Links</h3>

                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#skills">Skills</a></li>
                            <li><a href="#experience">Experience</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#contact">Contact</a></li>

                            <li>
                                <a
                                    href={TOOLS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-tools-link"
                                >
                                    <i className="bx bx-rocket" aria-hidden="true"></i>
                                    Developer Toolkit
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="footer-social">
                        <h3>Connect</h3>

                        <div className="social-links">
                            <a
                                href="https://github.com/ParavinMulla786"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <i className="bx bxl-github" aria-hidden="true"></i>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/paravin-mulla-bb2abb2b7/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <i className="bx bxl-linkedin-square" aria-hidden="true"></i>
                            </a>

                            <a
                                href="mailto:paravinmulla2004@gmail.com"
                                aria-label="Email"
                            >
                                <i className="bx bx-envelope" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="footer-bottom">
                    <p>
                        © {currentYear} Paravin Mulla. All rights reserved.
                    </p>

                    <p>
                        Built with ❤️ using React &amp; Vite
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
