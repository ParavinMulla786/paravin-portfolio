
import { useState, useEffect, useRef, useCallback } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Loader from './Loader';
import './Projects.css';

const GITHUB_USERNAME = 'ParavinMulla786';
const CARDS_PER_PAGE = 3;
const GITHUB_VIEW_ALL_AFTER = 12;
const TAB_TRANSITION_DELAY = 300;
const EXPAND_TRANSITION_DELAY = 400;

const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;

const LANG_COLORS = {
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
    // --------------------------------
    // Main states
    // --------------------------------

    const [activeTab, setActiveTab] = useState('top');
    const [isTabSwitching, setIsTabSwitching] = useState(false);

    // Featured projects
    const [topProjects, setTopProjects] = useState([]);
    const [topLoading, setTopLoading] = useState(true);
    const [topError, setTopError] = useState('');

    // GitHub repositories
    const [githubRepos, setGithubRepos] = useState([]);
    const [githubLoading, setGithubLoading] = useState(true);
    const [githubError, setGithubError] = useState('');

    // Pagination
    const [githubPage, setGithubPage] = useState(1);
    const [showAllTop, setShowAllTop] = useState(false);

    // Expansion animations
    const [topExpanding, setTopExpanding] = useState(false);
    const [githubExpanding, setGithubExpanding] = useState(false);

    // Scroll reveal
    const [sectionRef, isSectionVisible] = useScrollReveal({
        threshold: 0.05,
    });

    // Timer references
    const tabTimerRef = useRef(null);
    const topTimerRef = useRef(null);
    const githubTimerRef = useRef(null);

    const currentYear = new Date().getFullYear();

    // --------------------------------
    // Fetch featured projects
    // --------------------------------

    const fetchTopProjects = useCallback(async (signal) => {
        try {
            setTopLoading(true);
            setTopError('');

            const response = await fetch('/projects.json', { signal });

            if (!response.ok) {
                throw new Error(
                    `Unable to load featured projects (${response.status}).`
                );
            }

            const data = await response.json();

            if (!data || !Array.isArray(data.projects)) {
                throw new Error('Invalid projects.json format.');
            }

            setTopProjects(data.projects);
        } catch (error) {
            if (error.name === 'AbortError') return;

            setTopError(error.message || 'Something went wrong.');
            console.error('Featured projects error:', error);
        } finally {
            if (!signal?.aborted) {
                setTopLoading(false);
            }
        }
    }, []);

    // --------------------------------
    // Fetch GitHub repositories
    // --------------------------------

    const fetchGithubRepos = useCallback(async (signal) => {
        try {
            setGithubLoading(true);
            setGithubError('');

            const response = await fetch(
                `${GITHUB_API_URL}?sort=updated&direction=desc&per_page=100&type=public`,
                { signal }
            );

            if (response.status === 403 || response.status === 429) {
                throw new Error(
                    'GitHub API rate limit reached. Please try again later.'
                );
            }

            if (response.status === 404) {
                throw new Error('GitHub username was not found.');
            }

            if (!response.ok) {
                throw new Error('Unable to fetch GitHub repositories.');
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error('Invalid GitHub API response.');
            }

            const filteredRepos = data
                .filter((repo) => !repo.fork)
                .sort(
                    (a, b) =>
                        new Date(b.updated_at).getTime() -
                        new Date(a.updated_at).getTime()
                );

            setGithubRepos(filteredRepos);
            setGithubPage(1);
        } catch (error) {
            if (error.name === 'AbortError') return;

            setGithubError(error.message || 'Something went wrong.');
            console.error('GitHub repositories error:', error);
        } finally {
            if (!signal?.aborted) {
                setGithubLoading(false);
            }
        }
    }, []);

    // --------------------------------
    // Initial data fetching
    // --------------------------------

    useEffect(() => {
        const controller = new AbortController();

        fetchTopProjects(controller.signal);
        fetchGithubRepos(controller.signal);

        return () => {
            controller.abort();
        };
    }, [fetchTopProjects, fetchGithubRepos]);

    // --------------------------------
    // Cleanup timers
    // --------------------------------

    useEffect(() => {
        return () => {
            clearTimeout(tabTimerRef.current);
            clearTimeout(topTimerRef.current);
            clearTimeout(githubTimerRef.current);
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
        }, TAB_TRANSITION_DELAY);
    };

    // --------------------------------
    // Expand featured projects
    // --------------------------------

    const handleTopExpand = () => {
        if (topExpanding) return;

        setTopExpanding(true);

        topTimerRef.current = setTimeout(() => {
            setShowAllTop(true);
            setTopExpanding(false);
        }, EXPAND_TRANSITION_DELAY);
    };

    const handleTopCollapse = () => {
        clearTimeout(topTimerRef.current);

        setShowAllTop(false);
        setTopExpanding(false);

        document.getElementById('projects')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    // --------------------------------
    // GitHub pagination
    // --------------------------------

    const handleGithubShowMore = () => {
        if (githubExpanding) return;

        setGithubExpanding(true);

        githubTimerRef.current = setTimeout(() => {
            setGithubPage((previousPage) => previousPage + 1);
            setGithubExpanding(false);
        }, EXPAND_TRANSITION_DELAY);
    };

    // --------------------------------
    // Format repository update date
    // --------------------------------

    const formatDate = (dateString) => {
        if (!dateString) return 'Date unavailable';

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
    // Project image error handling
    // --------------------------------

    const handleImageError = (event) => {
        event.currentTarget.style.display = 'none';
    };

    // --------------------------------
    // Visible projects
    // --------------------------------

    const visibleTop = showAllTop
        ? topProjects
        : topProjects.slice(0, CARDS_PER_PAGE);

    const maxGithubVisible = githubPage * CARDS_PER_PAGE;

    const visibleGithub = githubRepos.slice(0, maxGithubVisible);

    const hasMoreGithub = githubRepos.length > maxGithubVisible;

    const showViewAllGithub =
        maxGithubVisible >= GITHUB_VIEW_ALL_AFTER && hasMoreGithub;

    // --------------------------------
    // Retry handlers
    // --------------------------------

    const retryTopProjects = () => {
        fetchTopProjects();
    };

    const retryGithubRepos = () => {
        fetchGithubRepos();
    };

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
                        <i
                            className="bx bx-briefcase-alt-2"
                            aria-hidden="true"
                        />
                        Portfolio Showcase {currentYear}
                    </span>

                    <h2 className="projects-main-title">
                        Crafted with Purpose
                    </h2>

                    <p className="projects-main-subtitle">
                        From full-stack applications to creative experiments,
                        each project reflects my passion for building
                        meaningful digital experiences with modern technologies.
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
                            GitHub Repositories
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

                    {/* =================================
                        FEATURED PROJECTS
                    ================================= */}

                    {activeTab === 'top' && (
                        <>
                            {topLoading && (
                                <div className="panel-state">
                                    <Loader />
                                    <p className="panel-state-text">
                                        Loading featured projects...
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
                                        onClick={retryTopProjects}
                                    >
                                        <i
                                            className="bx bx-refresh"
                                            aria-hidden="true"
                                        />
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
                                            <i
                                                className="bx bx-folder-open"
                                                aria-hidden="true"
                                            />
                                            <p className="panel-state-text">
                                                No featured projects available yet.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="projects-grid top-projects-grid">

                                            {visibleTop.map((project, index) => (
                                                <article
                                                    key={
                                                        project.id ??
                                                        project.title ??
                                                        index
                                                    }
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
                                                                alt={`${project.title} project screenshot`}
                                                                loading="lazy"
                                                                decoding="async"
                                                                onError={handleImageError}
                                                            />

                                                            <div className="project-image-overlay">
                                                                <span>
                                                                    Project Preview
                                                                </span>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* PROJECT DETAILS */}

                                                    <div className="top-card-body">

                                                        <div className="top-card-header">

                                                            <h3 className="top-card-title">
                                                                {project.title}
                                                            </h3>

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
                                                                        (technology, techIndex) => (
                                                                            <span
                                                                                key={`${technology}-${techIndex}`}
                                                                                className="tech-tag"
                                                                            >
                                                                                {technology}
                                                                            </span>
                                                                        )
                                                                    )}
                                                                </div>
                                                            )}

                                                    </div>
                                                </article>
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
                                                            <span>Show More Projects</span>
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

                    {/* =================================
                        GITHUB REPOSITORIES
                    ================================= */}

                    {activeTab === 'github' && (
                        <>
                            {githubLoading && (
                                <div className="panel-state">
                                    <Loader />
                                    <p className="panel-state-text">
                                        Fetching GitHub repositories...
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
                                        onClick={retryGithubRepos}
                                    >
                                        <i
                                            className="bx bx-refresh"
                                            aria-hidden="true"
                                        />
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
                                            <i
                                                className="bx bx-folder-open"
                                                aria-hidden="true"
                                            />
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
                                                            <i
                                                                className="bx bx-time-five"
                                                                aria-hidden="true"
                                                            />
                                                            {formatDate(repo.updated_at)}
                                                        </span>

                                                    </div>

                                                    <h3 className="repo-name">
                                                        {repo.name}
                                                    </h3>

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
                                                                            LANG_COLORS[repo.language] ||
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
                                                            View All Repositories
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
                                                            <span>
                                                                Show More Repositories
                                                            </span>
                                                            <i
                                                                className="bx bx-chevron-down"
                                                                aria-hidden="true"
                                                            />
                                                        </button>
                                                    )
                                                ) : (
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
                                                            Visit My GitHub Profile
                                                        </span>
                                                        <i
                                                            className="bx bx-link-external"
                                                            aria-hidden="true"
                                                        />
                                                    </a>
                                                )}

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
