
import { useEffect, useState } from 'react';
import './About.css';
import profileImage from '../assets/main-img.webp';

const GITHUB_USERNAME = 'ParavinMulla786';
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

const CACHE_KEY = 'paravin_github_profile_v3';
const CACHE_DURATION = 24 * 60 * 60 * 1000;

const INITIAL_GITHUB_DATA = {
    repos: null,
    joined: null,
    avatarUrl: '',
    languages: [],
    lastPulse: {
        name: 'Loading...',
        date: ''
    }
};

// Validate cached GitHub data before using it
const isValidGitHubData = (data) => {
    return (
        data &&
        typeof data === 'object' &&
        Array.isArray(data.languages) &&
        data.lastPulse &&
        typeof data.lastPulse === 'object'
    );
};

const AnimatedNumber = ({ value, suffix = '' }) => {
    return <>{value}{suffix}</>;
};

const About = () => {
    const [githubStatus, setGithubStatus] = useState('loading');
    const [githubData, setGithubData] = useState(INITIAL_GITHUB_DATA);

    useEffect(() => {
        let cancelled = false;

        const fetchGitHubData = async () => {
            try {
                // Load cached data first
                const cached = localStorage.getItem(CACHE_KEY);

                if (cached) {
                    try {
                        const parsed = JSON.parse(cached);

                        if (
                            parsed?.data &&
                            isValidGitHubData(parsed.data) &&
                            Date.now() - parsed.timestamp < CACHE_DURATION
                        ) {
                            if (!cancelled) {
                                setGithubData({
                                    ...INITIAL_GITHUB_DATA,
                                    ...parsed.data,
                                    lastPulse: {
                                        ...INITIAL_GITHUB_DATA.lastPulse,
                                        ...parsed.data.lastPulse
                                    }
                                });

                                setGithubStatus('ready');
                            }

                            return;
                        }
                    } catch (cacheError) {
                        console.warn('Invalid GitHub cache:', cacheError);
                    }
                }

                const headers = {
                    Accept: 'application/vnd.github+json'
                };

                // Fetch GitHub profile and repositories
                const [profileRes, reposRes] = await Promise.all([
                    fetch(
                        `https://api.github.com/users/${GITHUB_USERNAME}`,
                        { headers }
                    ),
                    fetch(
                        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=public`,
                        { headers }
                    )
                ]);

                if (!profileRes.ok || !reposRes.ok) {
                    throw new Error('Unable to load GitHub information');
                }

                const [profile, repos] = await Promise.all([
                    profileRes.json(),
                    reposRes.json()
                ]);

                if (!Array.isArray(repos)) {
                    throw new Error('Invalid GitHub repository response');
                }

                // Exclude forked repositories
                const ownRepos = repos.filter(repo => !repo.fork);

                // Calculate language distribution
                const languageCounts = {};

                ownRepos.forEach(repo => {
                    if (repo.language) {
                        languageCounts[repo.language] =
                            (languageCounts[repo.language] || 0) + 1;
                    }
                });

                const topLanguages = Object.entries(languageCounts)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5);

                const languageTotal = Object.values(languageCounts).reduce(
                    (sum, count) => sum + count,
                    0
                );

                const languages = topLanguages.map(([name, count]) => ({
                    name,
                    percent: Math.round(
                        (count / (languageTotal || 1)) * 100
                    )
                }));

                // Find latest updated original repository
                const latestRepo = [...ownRepos].sort(
                    (a, b) =>
                        new Date(b.updated_at) - new Date(a.updated_at)
                )[0];

                const lastPulse = latestRepo
                    ? {
                        name: latestRepo.name,
                        date: new Date(
                            latestRepo.updated_at
                        ).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                        })
                    }
                    : {
                        name: 'No repositories yet',
                        date: ''
                    };

                const freshData = {
                    repos: Number.isFinite(profile.public_repos)
                        ? profile.public_repos
                        : ownRepos.length,

                    joined: profile.created_at
                        ? new Date(profile.created_at).toLocaleDateString(
                            'en-US',
                            {
                                month: 'short',
                                year: 'numeric'
                            }
                        )
                        : '--',

                    avatarUrl: profile.avatar_url || '',
                    languages,
                    lastPulse
                };

                if (!cancelled) {
                    setGithubData(freshData);
                    setGithubStatus('ready');

                    // Save data to local storage
                    try {
                        localStorage.setItem(
                            CACHE_KEY,
                            JSON.stringify({
                                timestamp: Date.now(),
                                data: freshData
                            })
                        );
                    } catch (storageError) {
                        console.warn(
                            'GitHub cache unavailable:',
                            storageError
                        );
                    }
                }

            } catch (error) {
                console.error('GitHub API error:', error);

                // Try previously cached data if API fails
                try {
                    const cached = localStorage.getItem(CACHE_KEY);

                    if (cached) {
                        const parsed = JSON.parse(cached);

                        if (
                            parsed?.data &&
                            isValidGitHubData(parsed.data) &&
                            !cancelled
                        ) {
                            setGithubData({
                                ...INITIAL_GITHUB_DATA,
                                ...parsed.data,
                                lastPulse: {
                                    ...INITIAL_GITHUB_DATA.lastPulse,
                                    ...parsed.data.lastPulse
                                }
                            });

                            setGithubStatus('ready');
                            return;
                        }
                    }
                } catch (cacheError) {
                    console.warn('Unable to restore GitHub cache:', cacheError);
                }

                if (!cancelled) {
                    setGithubStatus('error');
                    setGithubData({
                        ...INITIAL_GITHUB_DATA,
                        lastPulse: {
                            name: 'Activity unavailable',
                            date: ''
                        }
                    });
                }
            }
        };

        fetchGitHubData();

        // Reveal animations
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('reveal-active');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        document.querySelectorAll('.reveal').forEach(element => {
            observer.observe(element);
        });

        return () => {
            cancelled = true;
            observer.disconnect();
        };
    }, []);

    return (
        <section id="github" className="section about-section">
            <div className="container">

                {/* GitHub Activity */}
                <div className="github-impact reveal">
                    <div className="section-header center">
                        <h2 className="section-title">
                            <i className="bx bxl-github"></i>
                            GitHub Activity
                        </h2>

                        <p className="section-subtitle">
                            A snapshot of my repositories, technologies and
                            development activity.
                        </p>
                    </div>

                    <div className="github-lux-container glass-card">

                        <div className="github-lux-header">
                            <div className="github-profile-brief">
                                <div className="profile-icon-wrapper">
                                    {githubData.avatarUrl ? (
                                        <img
                                            src={githubData.avatarUrl}
                                            alt="Paravin Mulla GitHub avatar"
                                            className="profile-avatar"
                                        />
                                    ) : (
                                        <i className="bx bxl-github profile-icon"></i>
                                    )}
                                </div>

                                <div className="profile-text">
                                    <h4>Paravin Mulla</h4>
                                    <p className="profile-meta">
                                        MERN Stack Developer
                                    </p>
                                </div>
                            </div>

                            <div className="main-stat-badge">
                                <span className="stat-value">
                                    {githubStatus === 'ready'
                                        ? (githubData.repos ?? 0).toLocaleString()
                                        : githubStatus === 'loading'
                                            ? 'Loading…'
                                            : 'Unavailable'}
                                </span>

                                <span className="stat-label">
                                    Public Repositories
                                </span>
                            </div>
                        </div>

                        {/* Languages */}
                        <div className="github-languages-section">
                            <div className="lang-header">
                                <span className="lang-title">
                                    Top Languages in Public Repositories
                                </span>

                                <div className="lang-legend">
                                    {githubData.languages.map(lang => (
                                        <div
                                            key={lang.name}
                                            className="legend-item"
                                        >
                                            <span
                                                className="dot"
                                                data-lang={lang.name}
                                            ></span>

                                            <span className="name">
                                                {lang.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {githubStatus === 'ready' &&
                            githubData.languages.length > 0 ? (
                                <div className="language-bar">
                                    {githubData.languages.map(lang => (
                                        <div
                                            key={lang.name}
                                            className="lang-segment"
                                            style={{
                                                width: `${lang.percent}%`
                                            }}
                                            data-lang={lang.name}
                                            title={`${lang.name}: ${lang.percent}%`}
                                        ></div>
                                    ))}
                                </div>
                            ) : (
                                <p className="github-data-note">
                                    {githubStatus === 'loading'
                                        ? 'Loading repository languages…'
                                        : githubStatus === 'error'
                                            ? 'Repository language details are unavailable right now.'
                                            : 'No repository language data is available.'}
                                </p>
                            )}
                        </div>

                        {/* Statistics */}
                        <div className="github-lux-grid dual-col">
                            <div className="lux-stat-item">
                                <span className="lux-label">
                                    GitHub Member Since
                                </span>

                                <span className="lux-value small">
                                    {githubStatus === 'ready'
                                        ? githubData.joined || 'Unavailable'
                                        : githubStatus === 'loading'
                                            ? 'Loading…'
                                            : 'Unavailable'}
                                </span>
                            </div>

                            <div className="lux-stat-item">
                                <span className="lux-label">
                                    Public repositories
                                </span>

                                <span className="lux-value small">
                                    {githubStatus === 'ready'
                                        ? (githubData.repos ?? 0).toLocaleString()
                                        : githubStatus === 'loading'
                                            ? 'Loading…'
                                            : 'Unavailable'}
                                </span>
                            </div>
                        </div>

                        {/* Contribution Graph */}
                        <div className="github-lux-graph">
                            <div className="graph-label">
                                <i className="bx bx-pulse"></i>
                                <span>Contribution Activity</span>
                            </div>

                            <div className="graph-scroll-container">
                                <img
                                    src={`https://ghchart.rshah.org/3cf82f6/${GITHUB_USERNAME}`}
                                    alt="GitHub contribution activity for Paravin Mulla"
                                    className="contribution-img"
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        {/* Latest Repository */}
                        <div className="github-activity-footer">
                            <div className="last-pulse-card">
                                <div className="pulse-indicator">
                                    <span className="pulse-dot"></span>

                                    <span className="pulse-label">
                                        Latest Repository Activity
                                    </span>
                                </div>

                                <div className="pulse-content">
                                    <span className="repo-name">
                                        {githubData.lastPulse?.name ||
                                            'No repository activity'}
                                    </span>

                                    <span className="update-date">
                                        {githubData.lastPulse?.date
                                            ? `Updated on ${githubData.lastPulse.date}`
                                            : 'No update available'}
                                    </span>
                                </div>
                            </div>

                            <div className="github-action-grid">
                                <a
                                    href={`${GITHUB_URL}?tab=repositories`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="gh-action-btn star-btn"
                                >
                                    <i className="bx bx-code-alt"></i>
                                    View Repositories
                                </a>

                                <a
                                    href={GITHUB_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="gh-action-btn follow-btn"
                                >
                                    <i className="bx bxl-github"></i>
                                    GitHub Profile
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* About Me */}
                <div className="about-divider reveal">
                    <span className="divider-line"></span>
                    <h3 className="about-me-title">About Me</h3>
                    <span className="divider-line"></span>
                </div>

                <div className="bento-grid-v2">

                    {/* Introduction */}
                    <div className="bento-card-v2 bio-card-v2 reveal">
                        <div className="card-header">
                            <i className="bx bx-user"></i>
                            <span>Who I Am</span>
                        </div>

                        <div className="card-content">
                            <h3>Turning Ideas Into Web Applications</h3>

                            <p>
                                I'm <strong>Paravin Mulla</strong>, a Computer
                                Science and Engineering graduate and MERN Stack
                                Developer from Pune, India. I enjoy building
                                responsive interfaces, developing REST APIs
                                and creating practical full-stack applications.
                            </p>

                            <p>
                                I completed a six-month MERN Stack development
                                internship at Scalefull Technologies, where I
                                gained practical experience in frontend and
                                backend development, database operations and
                                API integration.
                            </p>
                        </div>
                    </div>

                    {/* Profile */}
                    <div className="bento-card-v2 profile-card-v2 reveal">
                        <div className="image-wrapper">
                            <img
                                src={profileImage}
                                alt="Paravin Mulla"
                                loading="lazy"
                                decoding="async"
                            />

                            <div className="profile-overlay">
                                <h4>Paravin Mulla</h4>

                                <span className="status-badge">
                                    Open to Opportunities
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Technologies */}
                    <div className="bento-card-v2 tech-card-v2 reveal">
                        <div className="card-header">
                            <i className="bx bx-code-alt"></i>
                            <span>Core Technologies</span>
                        </div>

                        <div className="tech-mini-grid">
                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                                alt="React"
                                title="React"
                            />

                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                                alt="Node.js"
                                title="Node.js"
                            />

                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                                alt="MongoDB"
                                title="MongoDB"
                            />

                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                                alt="Java"
                                title="Java"
                            />
                        </div>
                    </div>

                    {/* Journey */}
                    <div className="bento-card-v2 impact-card-v2 reveal">
                        <div className="card-header">
                            <i className="bx bx-trending-up"></i>
                            <span>My Journey</span>
                        </div>

                        <div className="impact-stats-v2">
                            <div className="stat-group">
                                <span className="stat-val">
                                    <AnimatedNumber value={6} suffix="+" />
                                </span>

                                <span className="stat-lab">
                                    Months Internship
                                </span>
                            </div>

                            <div className="stat-group">
                                <span className="stat-val">
                                    <AnimatedNumber value={3} />
                                </span>

                                <span className="stat-lab">
                                    Featured Projects
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="bento-card-v2 visual-card-v2 reveal">
                        <div
                            className="visual-bg"
                            style={{
                                backgroundImage:
                                    'url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800")'
                            }}
                        ></div>

                        <div className="visual-overlay">
                            <i className="bx bx-code-curly"></i>
                        </div>
                    </div>

                    {/* Philosophy */}
                    <div className="bento-card-v2 philosophy-card-v2 reveal">
                        <div className="philosophy-v2">
                            <i className="bx bxs-quote-alt-left quote-icon"></i>

                            <blockquote className="philosophy-quote">
                                "Great software is built through continuous
                                learning, thoughtful problem-solving and
                                consistent improvement."
                            </blockquote>

                            <p className="philosophy-footer">
                                My Development Philosophy
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
