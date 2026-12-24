import './Experience.css';

const experience = [
    {
        icon: 'bx bx-code-alt',
        title: 'Frontend development',
        detail: 'Built responsive user interfaces with React.js, JavaScript, HTML and CSS.',
    },
    {
        icon: 'bx bx-server',
        title: 'REST API integration',
        detail: 'Worked with backend APIs, CRUD operations and application data flow.',
    },
    {
        icon: 'bx bx-data',
        title: 'Backend & database',
        detail: 'Used Node.js, Express.js, MongoDB and Mongoose for application functionality.',
    },
    {
        icon: 'bx bx-shield-quarter',
        title: 'Authentication',
        detail: 'Worked with JWT authentication, protected routes and role-based access.',
    },
];

const technologies = ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'JWT'];

const Experience = () => (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
        <div className="container">
            <div className="section-heading">
                <span className="section-kicker">Experience</span>
                <h2 id="experience-title">Internship experience</h2>
                <p>
                    Practical full-stack development experience gained during an approximately
                    six-month MERN Stack internship.
                </p>
            </div>

            <article className="experience-card">
                <div className="experience-main">
                    <span className="experience-date">Approximately 6 months</span>
                    <h3>MERN Stack Developer Intern</h3>
                    <p className="experience-company">
                        <i className="bx bx-buildings" aria-hidden="true" />
                        Scalefull Technologies
                    </p>
                    <p className="experience-summary">
                        Worked across frontend, backend and database layers while developing
                        practical web applications and REST API integrations.
                    </p>
                    <ul className="experience-technologies" aria-label="Technologies used">
                        {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                </div>

                <div className="experience-grid">
                    {experience.map((item) => (
                        <div className="experience-item" key={item.title}>
                            <i className={item.icon} aria-hidden="true" />
                            <div>
                                <h4>{item.title}</h4>
                                <p>{item.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </article>
        </div>
    </section>
);

export default Experience;
