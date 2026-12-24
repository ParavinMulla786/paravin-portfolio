
import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

// --------------------------------------
// SKILLS DATA
// --------------------------------------

const marqueeRows = [
    {
        direction: 'forward',
        skills: [
            {
                name: 'React.js',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
                category: 'Frontend',
                level: 'Intermediate',
                experience: 'Project Experience',
                description:
                    'Building reusable components, working with React Hooks, managing state and developing responsive user interfaces.',
            },
            {
                name: 'JavaScript',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                category: 'Frontend',
                level: 'Intermediate',
                experience: 'Project Experience',
                description:
                    'Working with ES6+, functions, arrays, objects, asynchronous JavaScript, promises and API integration.',
            },
            {
                name: 'HTML5',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
                category: 'Frontend',
                level: 'Good',
                experience: 'Project Experience',
                description:
                    'Creating structured web pages using semantic HTML elements, forms and accessible markup.',
            },
            {
                name: 'CSS3',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
                category: 'Frontend',
                level: 'Good',
                experience: 'Project Experience',
                description:
                    'Styling responsive interfaces using Flexbox, Grid, media queries, transitions and animations.',
            },
            {
                name: 'Redux Toolkit',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
                category: 'Frontend',
                level: 'Familiar',
                experience: 'Project Learning',
                description:
                    'Understanding centralized state management and application state handling with Redux Toolkit.',
            },
            {
                name: 'Bootstrap',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
                category: 'Frontend',
                level: 'Familiar',
                experience: 'Project Experience',
                description:
                    'Using Bootstrap components and responsive grid utilities to build web interfaces.',
            },
        ],
    },
    {
        direction: 'reverse',
        skills: [
            {
                name: 'Node.js',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
                category: 'Backend',
                level: 'Intermediate',
                experience: 'Internship & Projects',
                description:
                    'Developing server-side applications and backend functionality using JavaScript and Node.js.',
            },
            {
                name: 'Express.js',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
                category: 'Backend',
                level: 'Intermediate',
                experience: 'Internship & Projects',
                description:
                    'Creating REST APIs, handling routes, middleware, requests, responses and backend application logic.',
            },
            {
                name: 'REST API',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
                category: 'Backend',
                level: 'Intermediate',
                experience: 'Internship & Projects',
                description:
                    'Developing and integrating APIs using HTTP methods, status codes and CRUD operations.',
            },
            {
                name: 'JWT',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg',
                category: 'Authentication',
                level: 'Familiar',
                experience: 'Project Experience',
                description:
                    'Implementing token-based authentication and protected routes in web applications.',
            },
            {
                name: 'MongoDB',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
                category: 'Database',
                level: 'Intermediate',
                experience: 'Internship & Projects',
                description:
                    'Working with NoSQL databases, collections, documents and MongoDB CRUD operations using Mongoose.',
            },
            {
                name: 'MySQL',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
                category: 'Database',
                level: 'Familiar',
                experience: 'Internship & Projects',
                description:
                    'Working with relational databases, SQL queries, tables and CRUD operations.',
            },
        ],
    },
    {
        direction: 'forward',
        skills: [
            {
                name: 'Java',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
                category: 'Programming Language',
                level: 'Fundamentals',
                experience: 'Academic & Internship Learning',
                description:
                    'Understanding Java fundamentals, object-oriented programming, collections and exception handling.',
            },
            {
                name: 'Spring Boot',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
                category: 'Backend',
                level: 'Fundamentals',
                experience: 'Project Experience',
                description:
                    'Familiar with Spring Boot fundamentals and developing backend REST API applications.',
            },
            {
                name: 'SQL',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
                category: 'Database',
                level: 'Familiar',
                experience: 'Academic & Project Learning',
                description:
                    'Understanding SQL queries, database tables, filtering and CRUD operations.',
            },
            {
                name: 'Mongoose',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
                category: 'Database',
                level: 'Familiar',
                experience: 'Project Experience',
                description:
                    'Using Mongoose schemas, models and database operations in Node.js applications.',
            },
            {
                name: 'TypeScript',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
                category: 'Programming Language',
                level: 'Learning',
                experience: 'Currently Learning',
                description:
                    'Learning static typing and TypeScript fundamentals for JavaScript applications.',
            },
        ],
    },
    {
        direction: 'reverse',
        skills: [
            {
                name: 'Git',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
                category: 'Development Tools',
                level: 'Familiar',
                experience: 'Internship & Projects',
                description:
                    'Using version control for tracking code changes, commits, branches and collaboration.',
            },
            {
                name: 'GitHub',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
                category: 'Development Tools',
                level: 'Familiar',
                experience: 'Internship & Projects',
                description:
                    'Managing repositories, pushing code, maintaining projects and collaborating through GitHub.',
            },
            {
                name: 'Postman',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
                category: 'API Tools',
                level: 'Familiar',
                experience: 'Internship & Projects',
                description:
                    'Testing REST APIs, sending HTTP requests and checking API responses.',
            },
            {
                name: 'VS Code',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
                category: 'Development Tools',
                level: 'Regular Use',
                experience: 'Daily Development',
                description:
                    'Using Visual Studio Code for coding, debugging and managing development projects.',
            },
            {
                name: 'Axios',
                icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                category: 'API Tools',
                level: 'Familiar',
                experience: 'Internship & Projects',
                description:
                    'Making HTTP requests from frontend applications and integrating backend APIs.',
            },
        ],
    },
];

const skillGroups = [
    {
        title: 'Frontend',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Redux Toolkit', 'Bootstrap', 'Tailwind CSS'],
    },
    {
        title: 'Backend',
        skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
        title: 'Database',
        skills: ['MongoDB', 'MySQL'],
    },
    {
        title: 'Programming',
        skills: ['Core Java'],
    },
    {
        title: 'Tools',
        skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
];

const skillLookup = new Map(
    marqueeRows.flatMap((row) => row.skills).map((skill) => [skill.name, skill])
);

// --------------------------------------
// MARQUEE ROW COMPONENT
// --------------------------------------

const MarqueeRow = ({ skills, direction, onSelect }) => {
    const doubledSkills = [...skills, ...skills];

    return (
        <div
            className={`marquee-row ${
                direction === 'reverse' ? 'reverse' : ''
            }`}
        >
            <div className="marquee-track">
                {doubledSkills.map((skill, index) => (
                    <button
                        type="button"
                        key={`${skill.name}-${index}`}
                        className="skill-bubble"
                        onClick={() => onSelect(skill)}
                        aria-label={`View details about ${skill.name}`}
                    >
                        <img
                            src={skill.icon}
                            alt=""
                            loading="lazy"
                            draggable="false"
                        />
                        <span className="skill-name">
                            {skill.name}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

// --------------------------------------
// MAIN SKILLS COMPONENT
// --------------------------------------

const Skills = () => {
    const [sectionRef, isSectionVisible] = useScrollReveal({
        threshold: 0.1,
    });

    const [selectedSkill, setSelectedSkill] = useState(null);

    // Close popup using Escape key
    useEffect(() => {
        if (!selectedSkill) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedSkill(null);
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedSkill]);

    return (
        <section
            id="skills"
            className={`section skills-section reveal ${
                isSectionVisible ? 'active' : ''
            }`}
            ref={sectionRef}
        >
            <div className="container">

                <h2 className="section-title">
                    Skills & Expertise
                </h2>

                <div className="skill-groups">
                    {skillGroups.map((group) => (
                        <div className="skill-group" key={group.title}>
                            <h3>{group.title}</h3>
                            <div>
                                {group.skills.map((name) => {
                                    const lookupName = ({ 'REST APIs': 'REST API', 'JWT Authentication': 'JWT', 'Core Java': 'Java' })[name] || name;
                                    const skill = skillLookup.get(lookupName) || {
                                        name,
                                        category: group.title,
                                        description: `Used as part of my ${group.title.toLowerCase()} development work.`,
                                        level: 'Working knowledge',
                                        experience: 'Project & learning experience',
                                        icon: name === 'Tailwind CSS'
                                            ? 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
                                            : 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                                    };

                                    return (
                                        <button
                                            type="button"
                                            key={name}
                                            onClick={() => setSelectedSkill(skill)}
                                        >
                                            <img src={skill.icon} alt="" loading="lazy" />
                                            <span>{name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="skills-layout-wrapper">

                    {/* VISUAL CARD */}
                    <div className="skills-visual">
                        <div className="visual-card glass-card">
                            <img
                                src="https://img.magnific.com/premium-vector/software-developer-vector-illustration-communication-technology-cyber-security_1249867-5452.jpg?semt=ais_hybrid&w=740&q=80"
                                alt="Animated developer workspace"
                                className="pinterest-gif"
                                loading="lazy"
                            />

                            <div className="visual-overlay" />
                        </div>
                    </div>

                    {/* SKILLS MARQUEE */}
                    <div className="skills-marquee-container">
                        {marqueeRows.map((row, index) => (
                            <MarqueeRow
                                key={index}
                                skills={row.skills}
                                direction={row.direction}
                                onSelect={setSelectedSkill}
                            />
                        ))}
                    </div>

                </div>
            </div>

            {/* SKILL DETAILS POPUP */}
            <div
                className={`reactive-detail-overlay ${
                    selectedSkill ? 'active' : ''
                }`}
                onClick={() => setSelectedSkill(null)}
                aria-hidden={!selectedSkill}
            >
                {selectedSkill && (
                    <div
                        className="detail-content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="skill-detail-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {/* CLOSE BUTTON */}
                        <button
                            type="button"
                            className="close-detail"
                            onClick={() => setSelectedSkill(null)}
                            aria-label="Close skill details"
                        >
                            <i
                                className="bx bx-x"
                                aria-hidden="true"
                            />
                        </button>

                        {/* SKILL HEADER */}
                        <div className="detail-header">
                            <img
                                src={selectedSkill.icon}
                                alt=""
                                className="detail-icon"
                            />

                            <div className="detail-info">
                                <span className="detail-category">
                                    {selectedSkill.category}
                                </span>

                                <h2 id="skill-detail-title">
                                    {selectedSkill.name}
                                </h2>
                            </div>
                        </div>

                        {/* SKILL DESCRIPTION */}
                        <div className="detail-body">
                            <p>
                                {selectedSkill.description}
                            </p>

                            <div className="skill-stats">

                                <div className="stat-item">
                                    <span className="stat-label">
                                        Proficiency
                                    </span>

                                    <span className="stat-value">
                                        {selectedSkill.level}
                                    </span>
                                </div>

                                <div className="stat-item">
                                    <span className="stat-label">
                                        Experience
                                    </span>

                                    <span className="stat-value">
                                        {selectedSkill.experience}
                                    </span>
                                </div>

                            </div>

                            {/* PROJECT LINK */}
                            <div className="detail-actions">
                                <a
                                    href="#projects"
                                    className="see-projects-btn"
                                    onClick={() => setSelectedSkill(null)}
                                >
                                    <span>Explore Projects</span>

                                    <i
                                        className="bx bx-right-arrow-alt"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Skills;
