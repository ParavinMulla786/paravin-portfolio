import { useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Terminal from './components/Terminal';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import ProjectExplorer from './components/ProjectExplorer';
import ToolsSection from './components/ToolsSection';
import Skills from './components/Skills';
import Experience from './components/Experience';
import DeveloperJourney from './components/DeveloperJourney';
import About from './components/About';
import Contact from './components/Contact';
import TerminalAnnouncement from './components/TerminalAnnouncement';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import RollingSquare from './components/RollingSquare';



import './styles/index.css';
import './styles/premium.css';

function App() {
    useEffect(() => {
        const app = document.querySelector('.app');
        if (!app || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const targets = [
            '.experience-card', '.journey-item', '.skill-group', '.skills-visual',
            '.tools-content', '.tools-visual', '.contact-heading', '.contact-form',
            '.contact-social-links', '.bento-card-v2', '.github-impact',
            '.top-project-card', '.github-repo-card',
        ].join(',');

        const reveal = (root = app) => root.querySelectorAll?.(targets).forEach((element) => {
            if (element.dataset.motionObserved) return;
            element.dataset.motionObserved = 'true';
            observer.observe(element);
        });
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(({ isIntersecting, target }) => {
                if (!isIntersecting) return;
                target.classList.add('motion-visible');
                observer.unobserve(target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

        app.classList.add('motion-ready');
        reveal();
        const mutations = new MutationObserver((records) => {
            records.forEach(({ addedNodes }) => addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    if (node.matches?.(targets)) reveal(node.parentElement || app);
                    reveal(node);
                }
            }));
        });
        mutations.observe(app, { childList: true, subtree: true });

        return () => {
            mutations.disconnect();
            observer.disconnect();
            app.classList.remove('motion-ready');
        };
    }, []);

    return (
        <SmoothScrollProvider>
            <div className="app">
                <CustomCursor />
                <RollingSquare />
                <Terminal />
                <TerminalAnnouncement />
                <Header />
                <main>
                    <Hero />
                    {/* About Me — inline intro section, not in nav */}
                    <AboutMe />
                    <Experience />
                    <Projects />
                    <ProjectExplorer />
                    <ToolsSection />
                    <Skills />
                    <DeveloperJourney />
                    <About />
                    <Contact />
                </main>
                <Footer />
                <BackToTop />
            </div>
        </SmoothScrollProvider>
    );
}

export default App;
