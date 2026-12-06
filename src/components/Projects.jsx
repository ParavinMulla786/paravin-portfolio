
import { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Loader from './Loader';
import './Projects.css';

const GITHUB_USERNAME = 'ParavinMulla786';
const CARDS_PER_PAGE = 3;
const GITHUB_VIEW_ALL_AFTER = 12;

const langColors = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Java: '#b07219',
    'C++': '#f34b7d',
    C: '#555555',
    Shell: '#89e051',
    Ruby: '#701516',
    Go: '#00ADD8',
    Rust: '#dea584',
    PHP: '#4F5D95',
    'Jupyter Notebook': '#DA5B0B',
    Vue: '#41b883',
    Dart: '#00B4AB',
    Kotlin: '#A97BFF',
    Swift: '#F05138',
};

const Projects = () => {
    const [activeTab, setActiveTab] = useState('top');
    const [isTabSwitching, setIsTabSwitching] = useState(false);

    // Featured projects
    const [topProjects, setTopProjects] = useState([]);
    const [topLoading, setTopLoading] = useState(true);
    const [topError, setTopError] = useState(null);

    // GitHub repositories
    const [githubRepos, setGithubRepos] = useState([]);
    const [githubLoading, setGithubLoading] = useState(true);
    const [githubError, setGithubError] = useState(null);
    const [githubPage, setGithubPage] = useState(1);
    const [githubExpanding, setGithubExpanding] = useState(false);

    // Expand featured projects
    const [showAllTop, setShowAllTop] = useState(false);
    const [topExpanding, setTopExpanding] = useState(false);

    // Timer references
    const tabTimerRef = useRef(null);
    const expandTimerRef = useRef(null);

    const [sectionRef, isSectionVisible] = useScrollReveal({
        threshold: 0.05,
    });

    const currentYear = new Date().getFullYear();

    // --------------------------------
    // Fetch featured projects from JSON
    // --------------------------------
    const fetchTopProjects = async () => {
        try {
            setTopLoading(true);
            setTopError(null);

            const response = await fetch('/projects.json');

            if (!response.ok) {
                throw new Error('Failed to load projects.json');
            }

            const data = await response.json();

            if (!Array.isArray(data.projects)) {
                throw new Error('Invalid projects.json format');
            }

            setTopProjects(data.projects);
        } catch (error) {
            setTopError(error.message);
            console.error('Error loading projects:', error);
        } finally {
            setTopLoading(false);
        }
    };

    useEffect(() => {
        fetchTopProjects();
    }, []);

    // --------------------------------
    // Fetch GitHub repositories
    // --------------------------------
    const fetchGithubRepos = async () => {
        try {
            setGithubLoading(true);
            setGithubError(null);

            const response = await fetch(
                `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=public`
            );

            if (!response.ok) {
                if (response.status === 403 || response.status === 429) {
                    throw new Error(
                        'GitHub API rate limit reached. Please try again later.'
                    );
                }

                if (response.status === 404) {
                    throw new Error('GitHub user not found.');
                }

                throw new Error('Failed to load GitHub repositories.');
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error('Invalid GitHub API response.');
            }

            const filtered = data
                .filter((repo) => !repo.fork)
                .sort(
                    (a, b) =>
                        new Date(b.updated_at) - new Date(a.updated_at)
                );

            setGithubRepos(filtered);
            setGithubPage(1);
        } catch (error) {
            setGithubError(error.message);
            console.error('Error loading GitHub repositories:', error);
        } finally {
            setGithubLoading(false);
        }
    };

    useEffect(() => {
        fetchGithubRepos();
    }, []);

    // --------------------------------
    // Cleanup timers
    // --------------------------------
    useEffect(() => {
        return () => {
            clearTimeout(tabTimerRef.current);
            clearTimeout(expandTimerRef.current);
        };
    }, []);

    // --------------------------------
    // Tab switching
    // --------------------------------
    const handleTabChange = (tab) => {
        if (tab === activeTab || isTabSwitching) return;

        clearTimeout(tabTimerRef.current);

        setIsTabSwitching(true);

        tabTimerRef.current = setTimeout(() => {
            setActiveTab(tab);
            setIsTabSwitching(false);
        }, 300);
    };

    // --------------------------------
    // Expand featured projects
    // --------------------------------
    const handleTopExpand = () => {
        if (topExpanding) return;

        setTopExpanding(true);

        expandTimerRef.current = setTimeout(() => {
            setShowAllTop(true);
            setTopExpanding(false);
        }, 500);
    };

    const handleTopCollapse = () => {
        setShowAllTop(false);

        document.getElementById('projects')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    // --------------------------------
    // Show more GitHub repositories
    // --------------------------------
    const handleGithubShowMore = () => {
        if (githubExpanding) return;

        setGithubExpanding(true);

        expandTimerRef.current = setTimeout(() => {
            setGithubPage((prev) => prev + 1);
            setGithubExpanding(false);
        }, 500);
    };

    // --------------------------------
    // Format repository update date
    // --------------------------------
    const formatDate = (dateString) => {
        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return 'Date unavailable';
        }

        const diffDays = Math.max(
            0,
            Math.floor(
                (Date.now() - date.getTime()) / (1000 * 60 * 60 * 24)
            )
        );

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 30) return `${diffDays}d ago`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;

        return `${Math.floor(diffDays / 365)}y ago`;
    };

    // --------------------------------
    // Visible projects and repositories
    // --------------------------------
    const visibleTop = showAllTop
        ? topProjects
        : topProjects.slice(0, CARDS_PER_PAGE);

    const maxGithubVisible = githubPage * CARDS_PER_PAGE;

    const visibleGithub = githubRepos.slice(0, maxGithubVisible);

    const hasMoreGithub = githubRepos.length > maxGithubVisible;

    const showViewAllGithub =
        githubPage * CARDS_PER_PAGE >= GITHUB_VIEW_ALL_AFTER &&
        hasMoreGithub;

    // --------------------------------
    // Render
    // --------------------------------
    return (
        <section
            id="projects"
            className={`section projects-section reveal ${
                isSectionVisible ? 'active' : ''
            }`}
            ref={sectionRef}
        >
            <div className="container projects-container">

                {/* SECTION HEADER */}
                <div className="projects-hero-header">

                    <span className="projects-badge">
                        <i className="bx bx-briefcase-alt-2" aria-hidden="true" />
                        Portfolio Showcase {currentYear}
                    </span>

                    <h2 className="projects-main-title">
                        Crafted with Purpose
                    </h2>

                    <p className="projects-main-subtitle">
                        From full-stack applications to creative experiments —
                        each project represents a unique challenge solved
                        with modern technologies.
                    </p>

                    {/* FILTER TABS */}
                    <div
                        className="projects-tabs"
                        role="group"
                        aria-label="Project categories"
                    >
                        <button
                            type="button"
                            className={`projects-tab ${
                                activeTab === 'top' ? 'active' : ''
                            }`}
                            onClick={() => handleTabChange('top')}
                            aria-pressed={activeTab === 'top'}
                            disabled={isTabSwitching}
                        >
                            <i className="bx bx-star" aria-hidden="true" />
                            Top Projects
                        </button>

                        <button
                            type="button"
                            className={`projects-tab ${
                                activeTab === 'github' ? 'active' : ''
                            }`}
                            onClick={() => handleTabChange('github')}
                            aria-pressed={activeTab === 'github'}
                            disabled={isTabSwitching}
                        >
                            <i className="bx bxl-github" aria-hidden="true" />
                            GitHub
                        </button>
                    </div>
                </div>

                {/* TAB CONTENT */}
                <div
                    className={`tab-content ${
                        isTabSwitching ? 'switching' : ''
                    }`}
                    aria-busy={
                        activeTab === 'top' ? topLoading : githubLoading
                    }
                >

                    {/* ==============================
                        TOP PROJECTS TAB
                    ============================== */}
                    {activeTab === 'top' && (
                        <>
                            {topLoading && (
                                <div className="panel-state">
                                    <Loader />
                                    <p className="panel-state-text">
                                        Loading projects...
                                    </p>
                                </div>
                            )}

                            {!topLoading && topError && (
                                <div className="panel-state error">
                                    <i
                                        className="bx bx-error-circle"
                                        aria-hidden="true"
                                    />
                                    <p className="panel-state-text">
                                        {topError}
                                    </p>

                                    <button
                                        type="button"
                                        className="panel-expand-btn"
                                        onClick={fetchTopProjects}
                                    >
                                        Try Again
                                    </button>
                                </div>
                            )}

                            {!topLoading && !topError && (
                                <>
                                    {isTabSwitching ? (
                                        <div className="selection-loader-container">
                                            <Loader />
                                        </div>
                                    ) : topProjects.length === 0 ? (
                                        <div className="panel-state">
                                            <p className="panel-state-text">
                                                No featured projects available yet.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="projects-grid top-projects-grid">
                                            {visibleTop.map((project, index) => (
                                                <div
                                                    key={project.id ?? project.title}
                                                    className="top-project-card"
                                                    style={{
                                                        '--card-index':
                                                            index % CARDS_PER_PAGE,
                                                    }}
                                                >
                                                    {/* PROJECT IMAGE */}
                                                    {project.image && (
                                                        <div className="top-card-image">
                                                            <img
                                                                src={project.image}
                                                                alt={`${project.title} project preview`}
                                                                loading="lazy"
                                                            />
                                                        </div>
                                                    )}

                                                    {/* PROJECT DETAILS */}
                                                    <div className="top-card-body">

                                                        <div className="top-card-header">
                                                            <h4 className="top-card-title">
                                                                {project.title}
                                                            </h4>

                                                            <div className="top-card-actions">
                                                                {project.github && (
                                                                    <a
                                                                        href={project.github}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="top-card-link"
                                                                        title="View source code"
                                                                        aria-label={`View ${project.title} source code on GitHub`}
                                                                    >
                                                                        <i
                                                                            className="bx bxl-github"
                                                                            aria-hidden="true"
                                                                        />
                                                                    </a>
                                                                )}

                                                                {project.demo && (
                                                                    <a
                                                                        href={project.demo}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="top-card-link primary"
                                                                        title="Live preview"
                                                                        aria-label={`View ${project.title} live demo`}
                                                                    >
                                                                        <i
                                                                            className="bx bx-link-external"
                                                                            aria-hidden="true"
                                                                        />
                                                                    </a>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <p className="top-card-desc">
                                                            {project.description}
                                                        </p>

                                                        {Array.isArray(project.tech) &&
                                                            project.tech.length > 0 && (
                                                                <div className="top-card-tech">
                                                                    {project.tech.map(
                                                                        (technology, index) => (
                                                                            <span
                                                                                key={`${technology}-${index}`}
                                                                                className="tech-tag"
                                                                            >
                                                                                {technology}
                                                                            </span>
                                                                        )
                                                                    )}
                                                                </div>
                                                            )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* SHOW MORE / LESS */}
                                    {topProjects.length > CARDS_PER_PAGE &&
                                        !isTabSwitching && (
                                            <div className="panel-expand-wrapper">

                                                {!showAllTop ? (
                                                    topExpanding ? (
                                                        <Loader />
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            className="panel-expand-btn"
                                                            onClick={handleTopExpand}
                                                        >
                                                            <span>Show More</span>
                                                            <i
                                                                className="bx bx-chevron-down"
                                                                aria-hidden="true"
                                                            />
                                                        </button>
                                                    )
                                                ) : (
                                                    <button
                                                        type="button"
                                                        className="panel-expand-btn"
                                                        onClick={handleTopCollapse}
                                                    >
                                                        <span>Show Less</span>
                                                        <i
                                                            className="bx bx-chevron-up"
                                                            aria-hidden="true"
                                                        />
                                                    </button>
                                                )}

                                            </div>
                                        )}
                                </>
                            )}
                        </>
                    )}

                    {/* ==============================
                        GITHUB TAB
                    ============================== */}
                    {activeTab === 'github' && (
                        <>
                            {githubLoading && (
                                <div className="panel-state">
                                    <Loader />
                                    <p className="panel-state-text">
                                        Fetching repositories...
                                    </p>
                                </div>
                            )}

                            {!githubLoading && githubError && (
                                <div className="panel-state error">
                                    <i
                                        className="bx bx-error-circle"
                                        aria-hidden="true"
                                    />

                                    <p className="panel-state-text">
                                        {githubError}
                                    </p>

                                    <button
                                        type="button"
                                        className="panel-expand-btn"
                                        onClick={fetchGithubRepos}
                                    >
                                        Try Again
                                    </button>
                                </div>
                            )}

                            {!githubLoading && !githubError && (
                                <>
                                    {isTabSwitching ? (
                                        <div className="selection-loader-container">
                                            <Loader />
                                        </div>
                                    ) : githubRepos.length === 0 ? (
                                        <div className="panel-state">
                                            <p className="panel-state-text">
                                                No public repositories found.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="projects-grid github-repos-grid">
                                            {visibleGithub.map((repo, index) => (
                                                <a
                                                    key={repo.id}
                                                    className="github-repo-card"
                                                    href={repo.html_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Open GitHub repository ${repo.name}`}
                                                    style={{
                                                        '--card-index':
                                                            index % CARDS_PER_PAGE,
                                                    }}
                                                >
                                                    <div className="repo-card-top">

                                                        <div className="repo-icon">
                                                            <i
                                                                className="bx bx-git-repo-forked"
                                                                aria-hidden="true"
                                                            />
                                                        </div>

                                                        <span className="repo-updated">
                                                            {formatDate(repo.updated_at)}
                                                        </span>
                                                    </div>

                                                    <h4 className="repo-name">
                                                        {repo.name}
                                                    </h4>

                                                    <p className="repo-desc">
                                                        {repo.description ||
                                                            'No description provided.'}
                                                    </p>

                                                    <div className="repo-meta">

                                                        {repo.language && (
                                                            <span className="repo-lang">
                                                                <span
                                                                    className="lang-dot"
                                                                    style={{
                                                                        background:
                                                                            langColors[repo.language] ||
                                                                            '#8b949e',
                                                                    }}
                                                                />

                                                                {repo.language}
                                                            </span>
                                                        )}

                                                        <span className="repo-stat">
                                                            <i
                                                                className="bx bx-star"
                                                                aria-hidden="true"
                                                            />
                                                            {repo.stargazers_count}
                                                        </span>

                                                        <span className="repo-stat">
                                                            <i
                                                                className="bx bx-git-repo-forked"
                                                                aria-hidden="true"
                                                            />
                                                            {repo.forks_count}
                                                        </span>

                                                    </div>
                                                </a>
                                            ))}
                                        </div>
                                    )}

                                    {/* GITHUB PAGINATION */}
                                    {!isTabSwitching &&
                                        githubRepos.length > 0 && (
                                            <div className="panel-expand-wrapper">

                                                {showViewAllGithub ? (
                                                    <a
                                                        href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="github-view-all-btn"
                                                    >
                                                        <i
                                                            className="bx bxl-github"
                                                            aria-hidden="true"
                                                        />

                                                        <span>
                                                            View Complete on GitHub
                                                        </span>

                                                        <i
                                                            className="bx bx-link-external"
                                                            aria-hidden="true"
                                                        />
                                                    </a>
                                                ) : hasMoreGithub ? (
                                                    githubExpanding ? (
                                                        <Loader />
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            className="panel-expand-btn"
                                                            onClick={handleGithubShowMore}
                                                        >
                                                            <span>Show More</span>
                                                            <i
                                                                className="bx bx-chevron-down"
                                                                aria-hidden="true"
                                                            />
                                                        </button>
                                                    )
                                                ) : null}

                                            </div>
                                        )}
                                </>
                            )}
                        </>
                    )}

                </div>
            </div>
        </section>
    );
};

export default Projects;
