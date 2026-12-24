
import { useState, useEffect } from 'react';
import './Header.css';

const sections = ['home', 'about', 'skills', 'experience', 'projects', 'journey', 'github', 'contact'];

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (ticking) return;

            ticking = true;

            window.requestAnimationFrame(() => {
                setIsScrolled(window.scrollY > 50);

                const totalHeight =
                    document.documentElement.scrollHeight - window.innerHeight;

                const progress = totalHeight > 0
                    ? (window.scrollY / totalHeight) * 100
                    : 0;

                setScrollProgress(Math.min(100, Math.max(0, progress)));

                let currentSection = 'home';
                let closestTop = -Infinity;

                sections.forEach((section) => {
                    const element = document.getElementById(section);

                    if (element) {
                        const rect = element.getBoundingClientRect();

                        if (rect.top <= 120 && rect.top > closestTop) {
                            currentSection = section;
                            closestTop = rect.top;
                        }
                    }
                });

                setActiveSection(currentSection);
                ticking = false;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    // Close mobile menu with Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // Close mobile menu when switching to desktop width
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 900) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);

        if (element) {
            element.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'auto'
                    : 'smooth',
                block: 'start'
            });

            setActiveSection(sectionId);
        }

        setIsMobileMenuOpen(false);
    };

    const renderNavLinks = (isMobile = false) => (
        sections.map((section) => (
            <button
                key={section}
                type="button"
                onClick={() => scrollToSection(section)}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                aria-current={activeSection === section ? 'location' : undefined}
                tabIndex={isMobile && !isMobileMenuOpen ? -1 : undefined}
            >
                {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
        ))
    );

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            {/* Scroll Progress */}
            <div
                className="scroll-progress-bar"
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            />

            <div className="container">
                <div className="header-content">

                    {/* Logo and Availability */}
                    <div
                        className="logo-section"
                        onClick={() => scrollToSection('home')}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                scrollToSection('home');
                            }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label="Go to home section"
                    >
                        <div className="logo gradient-text">
                            Paravin Mulla
                        </div>

                        <div className="status-badge">
                            <span className="status-dot" />
                            <span className="status-text">
                                Open to Opportunities
                            </span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="nav-desktop" aria-label="Main navigation">
                        {renderNavLinks()}

                        <a
                            href="/resume.pdf"
                            download
                            className="nav-tools-btn"
                        >
                            <i className="bx bx-download" aria-hidden="true" />
                            Resume
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        className="mobile-menu-btn"
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        <i
                            className={`bx ${isMobileMenuOpen ? 'bx-x' : 'bx-menu'}`}
                            aria-hidden="true"
                        />
                    </button>
                </div>

                {/* Mobile Navigation */}
                <nav
                    id="mobile-navigation"
                    className={`nav-mobile ${isMobileMenuOpen ? 'open' : ''}`}
                    aria-label="Mobile navigation"
                    aria-hidden={!isMobileMenuOpen}
                >
                    {renderNavLinks(true)}

                    <a
                        href="/resume.pdf"
                        download
                        className="nav-tools-btn"
                        tabIndex={isMobileMenuOpen ? 0 : -1}
                    >
                        <i className="bx bx-download" aria-hidden="true" />
                        Download Resume
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
