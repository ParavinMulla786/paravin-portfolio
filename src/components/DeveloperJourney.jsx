import './DeveloperJourney.css';

const journey = [
    {
        period: '2026',
        title: 'B.Tech Computer Science Engineering',
        detail: 'Completed the B.Tech CSE graduate journey in 2026.',
    },
    {
        period: 'MERN learning',
        title: 'Full-stack development',
        detail: 'Built practical experience with React.js, Node.js, Express.js and MongoDB.',
    },
    {
        period: 'Approximately 6 months',
        title: 'Scalefull Technologies internship',
        detail: 'Applied MERN Stack skills to frontend, REST API, backend and database work.',
    },
    {
        period: 'Project work',
        title: 'Portfolio projects',
        detail: 'Developed LMS, e-commerce, e-waste management and project management applications.',
    },
    {
        period: 'Current',
        title: 'Career goal',
        detail: 'Seeking opportunities as a MERN Stack Developer or Software Developer.',
    },
];

const learning = ['TypeScript', 'Next.js', 'Advanced Java and Spring Boot'];
const opportunities = ['MERN Developer', 'React.js Developer', 'Frontend Developer', 'Full Stack Developer', 'Junior Software Developer'];

const DeveloperJourney = () => (
    <section id="journey" className="section journey-section" aria-labelledby="journey-title">
        <div className="container">
            <div className="section-heading">
                <span className="section-kicker">Developer Journey</span>
                <h2 id="journey-title">From learning to building</h2>
                <p>A concise view of my education, development experience and current career direction.</p>
            </div>

            <div className="journey-list">
                {journey.map((item, index) => (
                    <article className="journey-item" key={item.title}>
                        <span className="journey-index">{String(index + 1).padStart(2, '0')}</span>
                        <div>
                            <span className="journey-period">{item.period}</span>
                            <h3>{item.title}</h3>
                            <p>{item.detail}</p>
                        </div>
                    </article>
                ))}
            </div>

            <div className="journey-next-grid">
                <article className="journey-next-card">
                    <span className="section-kicker">Currently learning</span>
                    <h3>Growing my toolkit</h3>
                    <ul>{learning.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
                <article className="journey-next-card">
                    <span className="section-kicker">Open to opportunities</span>
                    <h3>Roles I’m exploring</h3>
                    <ul>{opportunities.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
            </div>
        </div>
    </section>
);

export default DeveloperJourney;
