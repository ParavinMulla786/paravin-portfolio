
import { useEffect, useRef } from 'react';
import { TOOLS_URL } from '../constants';
import './ToolsSection.css';

const ToolsSection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        // Show section when it enters the viewport
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('tools-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2,
            }
        );

        observer.observe(section);

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <section
            className="tools-section"
            ref={sectionRef}
            aria-labelledby="tools-heading"
        >
            <div className="container">
                <div className="tools-inner">

                    {/* LEFT CONTENT */}
                    <div className="tools-content">

                        <div className="tools-badge">
                            <i
                                className="bx bx-code-alt"
                                aria-hidden="true"
                            />
                            <span>My Developer Toolkit</span>
                        </div>

                        <h2
                            className="tools-heading"
                            id="tools-heading"
                        >
                            Technologies I{' '}
                            <span className="tools-highlight">
                                Work With
                            </span>
                        </h2>

                        <p className="tools-description">
                            I enjoy building full-stack web applications
                            using modern technologies. From developing
                            responsive user interfaces to creating REST
                            APIs and managing databases, these are the
                            technologies I use in my development workflow.
                        </p>

                        <div className="tools-features">

                            <div className="tools-feature-item">
                                <i
                                    className="bx bx-check-circle"
                                    aria-hidden="true"
                                />
                                <span>
                                    Frontend development with React.js
                                </span>
                            </div>

                            <div className="tools-feature-item">
                                <i
                                    className="bx bx-check-circle"
                                    aria-hidden="true"
                                />
                                <span>
                                    Backend development with Node.js and Express
                                </span>
                            </div>

                            <div className="tools-feature-item">
                                <i
                                    className="bx bx-check-circle"
                                    aria-hidden="true"
                                />
                                <span>
                                    Database management with MongoDB and MySQL
                                </span>
                            </div>

                        </div>

                        {/* GITHUB BUTTON */}
                        <a
                            href={TOOLS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tools-cta-btn"
                            aria-label="Visit my GitHub profile"
                        >
                            <span>Explore My GitHub</span>

                            <i
                                className="bx bx-arrow-back bx-rotate-180"
                                aria-hidden="true"
                            />
                        </a>

                    </div>

                    {/* RIGHT VISUAL */}
                    <div className="tools-visual">

                        <a
                            href={TOOLS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tools-card-link"
                            aria-label="Visit Paravin Mulla's GitHub profile"
                        >
                            <div className="tools-card">

                                {/* CARD HEADER */}
                                <div className="tools-card-header">

                                    <div
                                        className="tools-dots"
                                        aria-hidden="true"
                                    >
                                        <span className="dot dot-red" />
                                        <span className="dot dot-yellow" />
                                        <span className="dot dot-green" />
                                    </div>

                                    <span className="tools-card-title">
                                        developer-stack.js
                                    </span>

                                </div>

                                {/* CODE CONTENT */}
                                <div
                                    className="tools-card-body"
                                    aria-hidden="true"
                                >
                                    <div className="code-line">
                                        <span className="code-keyword">
                                            const
                                        </span>{' '}
                                        <span className="code-var">
                                            stack
                                        </span>{' '}
                                        <span className="code-op">=</span>{' '}
                                        <span className="code-bracket">
                                            [
                                        </span>
                                    </div>

                                    <div className="code-line code-indent">
                                        <span className="code-string">
                                            "React.js"
                                        </span>
                                        <span className="code-op">,</span>
                                    </div>

                                    <div className="code-line code-indent">
                                        <span className="code-string">
                                            "Node.js"
                                        </span>
                                        <span className="code-op">,</span>
                                    </div>

                                    <div className="code-line code-indent">
                                        <span className="code-string">
                                            "Express.js"
                                        </span>
                                        <span className="code-op">,</span>
                                    </div>

                                    <div className="code-line code-indent">
                                        <span className="code-string">
                                            "MongoDB"
                                        </span>
                                        <span className="code-op">,</span>
                                    </div>

                                    <div className="code-line code-indent code-blink">
                                        <span className="code-string">
                                            "Java"
                                        </span>
                                    </div>

                                    <div className="code-line">
                                        <span className="code-bracket">
                                            ]
                                        </span>
                                    </div>

                                    <div className="code-line code-spacer" />

                                    <div className="code-line">
                                        <span className="code-keyword">
                                            export default
                                        </span>{' '}
                                        <span className="code-var">
                                            stack
                                        </span>
                                    </div>

                                </div>

                                <div className="tools-card-glow" />

                            </div>
                        </a>

                        {/* FLOATING CHIPS */}
                        <div className="tools-chip tools-chip-1">
                            <i
                                className="bx bxs-zap"
                                aria-hidden="true"
                            />
                            <span>Full Stack Development</span>
                        </div>

                        <div className="tools-chip tools-chip-2">
                            <i
                                className="bx bxs-star"
                                aria-hidden="true"
                            />
                            <span>Continuous Learning</span>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default ToolsSection;
