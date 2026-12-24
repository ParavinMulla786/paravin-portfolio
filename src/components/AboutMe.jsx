
import { useEffect, useRef } from 'react';
import profileImg from '../assets/img.jpg';
import './AboutMe.css';

const achievements = [
    {
        icon: 'bx bx-briefcase',
        title: 'MERN Stack Internship',
        detail: 'Completed approximately 6 months of Full Stack Development internship at Scalefull Technologies.',
        color: '#f59e0b',
    },
    {
        icon: 'bx bx-code-alt',
        title: '3 Full-Stack Projects',
        detail: 'Developed EduLearn LMS, Multi-Vendor E-Commerce, and Smart e-Waste Management applications.',
        color: '#6366f1',
    },
    {
        icon: 'bx bxl-react',
        title: 'Frontend Development',
        detail: 'Hands-on experience with React.js, JavaScript, HTML, CSS, Bootstrap, React Hooks and Redux Toolkit.',
        color: '#10b981',
    },
    {
        icon: 'bx bx-server',
        title: 'Backend Development',
        detail: 'Experience building REST APIs using Node.js, Express.js, MongoDB, Mongoose and MySQL.',
        color: '#ec4899',
    },
    {
        icon: 'bx bx-shield-quarter',
        title: 'Authentication & Security',
        detail: 'Implemented JWT authentication, bcrypt password hashing, protected routes and role-based access control.',
        color: '#06b6d4',
    },
    {
        icon: 'bx bx-trophy',
        title: 'Academic Achievement',
        detail: 'Consistently ranked among the top 3 students in semesters and secured 1st rank in the 7th semester.',
        color: '#8b5cf6',
    },
];

const profileHighlights = [
    { icon: 'bx bx-graduation', title: '2026 Graduate', detail: 'Computer Science Engineering' },
    { icon: 'bx bx-briefcase-alt-2', title: '6 Months', detail: 'MERN Stack internship' },
    { icon: 'bx bx-layer', title: 'Full Stack', detail: 'Frontend, APIs and databases' },
    { icon: 'bx bx-check-shield', title: 'Open to Work', detail: 'Developer opportunities' },
];

const AboutMe = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('am-visible');
                    }
                });
            },
            { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
        );

        const els = sectionRef.current?.querySelectorAll('.am-reveal');
        els?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            className="about-me-section"
            ref={sectionRef}
            aria-label="About Paravin Mulla"
        >
            {/* Background accents */}
            <div className="am-bg-blob am-blob-1" />
            <div className="am-bg-blob am-blob-2" />

            <div className="container am-outer">

                {/* Introduction and Profile Photo */}
                <div className="am-top-row am-reveal">

                    {/* Left - Introduction */}
                    <div className="am-left">

                        <span className="am-eyebrow">
                            <i className="bx bx-user-circle" /> Who am I
                        </span>

                        <div className="am-heading-wrapper">
                            <h2 className="am-heading">
                                I'm{' '}
                                <span className="am-name-highlight">
                                    Paravin Mulla
                                </span>
                            </h2>

                            <span className="am-nickname">
                                ~ MERN Stack Developer
                            </span>
                        </div>

                        <p className="am-bio">
                            I'm a <strong>Computer Science and Engineering
                            graduate</strong> passionate about building modern,
                            responsive and user-friendly web applications.
                            I enjoy working with the <strong>MERN stack</strong>
                            and developing practical solutions using
                            React.js, Node.js, Express.js and MongoDB.
                        </p>

                        <p className="am-bio">
                            I completed a <strong>MERN Stack Developer
                            internship at Scalefull Technologies</strong>,
                            where I gained practical experience in frontend
                            development, REST API integration, backend
                            development, database operations and
                            authentication. I have also worked on projects
                            involving <strong>JWT authentication, role-based
                            access control and CRUD operations</strong>.
                        </p>

                        <div className="am-quick-tags">

                            <span className="am-tag">
                                <i className="bx bx-map-pin" /> Pune, India
                            </span>

                            <span className="am-tag">
                                <i className="bx bx-graduation" /> B.Tech CSE
                            </span>

                            <span className="am-tag am-tag-available">
                                <i className="bx bx-circle" />
                                Open to Opportunities
                            </span>

                            <span className="am-tag">
                                <i className="bx bx-code-alt" /> MERN Developer
                            </span>

                        </div>

                        <div className="am-profile-highlights" aria-label="Professional highlights">
                            {profileHighlights.map((item) => (
                                <article className="am-profile-highlight" key={item.title}>
                                    <i className={`bx ${item.icon}`} aria-hidden="true" />
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.detail}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Right - Profile Photo */}
                    <div className="am-right">
                        <div className="am-photo-frame">

                            <img
                                src={profileImg}
                                alt="Paravin Mulla - MERN Stack Developer"
                                className="am-photo"
                            />

                            <div className="am-photo-badge">
                                <i className="bx bx-code-alt" />
                                <span>MERN Stack Developer</span>
                            </div>

                            <div className="am-photo-deco am-deco-1" />
                            <div className="am-photo-deco am-deco-2" />

                        </div>
                    </div>

                </div>

                {/* Achievements and Highlights */}
                <div
                    className="am-achievements-block am-reveal"
                    style={{ '--am-delay': '0.1s' }}
                >
                    <h3 className="am-sub-heading">
                        <i className="bx bx-medal" />
                        Achievements &amp; Highlights
                    </h3>

                    <div className="am-achievements-grid">

                        {achievements.map((a, i) => (
                            <div
                                key={a.title}
                                className="am-ach-card"
                                style={{
                                    '--ach-color': a.color,
                                    '--ach-delay': `${i * 0.07}s`
                                }}
                            >
                                <div className="am-ach-icon">
                                    <i className={a.icon} />
                                </div>

                                <div className="am-ach-text">
                                    <h4>{a.title}</h4>
                                    <p>{a.detail}</p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutMe;
