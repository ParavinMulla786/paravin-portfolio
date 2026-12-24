import { useEffect, useMemo, useState } from 'react';
import './ProjectExplorer.css';

const ProjectExplorer = () => {
    const [projects, setProjects] = useState([]);
    const [filter, setFilter] = useState('All');
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        fetch('/projects.json', { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error('Unable to load projects.');
                return response.json();
            })
            .then((data) => setProjects(Array.isArray(data.projects) ? data.projects : []))
            .catch((fetchError) => {
                if (fetchError.name !== 'AbortError') {
                    setError(fetchError.message);
                }
            });

        return () => controller.abort();
    }, []);

    const filters = useMemo(() => {
        const technologies = projects.flatMap((project) => project.tech || []);
        return ['All', ...Array.from(new Set(technologies))];
    }, [projects]);

    const visibleProjects = filter === 'All'
        ? projects
        : projects.filter((project) => project.tech?.includes(filter));

    return (
        <section id="project-explorer" className="section explorer-section" aria-labelledby="explorer-title">
            <div className="container">
                <div className="section-heading">
                    <span className="section-kicker">Project Explorer</span>
                    <h2 id="explorer-title">Explore by technology</h2>
                    <p>Filter the portfolio by the technologies used in each project.</p>
                </div>

                {error && <p className="explorer-error" role="status">{error}</p>}

                <div className="explorer-filters" aria-label="Filter projects by technology">
                    {filters.map((technology) => (
                        <button
                            type="button"
                            key={technology}
                            className={filter === technology ? 'active' : ''}
                            aria-pressed={filter === technology}
                            onClick={() => setFilter(technology)}
                        >
                            {technology}
                        </button>
                    ))}
                </div>

                <div className="explorer-grid">
                    {visibleProjects.map((project) => (
                        <article className="explorer-card" key={project.id}>
                            <div className="explorer-card-top">
                                <span>{project.category || 'Full-stack project'}</span>
                                <i className="bx bx-folder" aria-hidden="true" />
                            </div>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            {project.features?.length > 0 && (
                                <ul>
                                    {project.features.map((feature) => (
                                        <li key={feature}>{feature}</li>
                                    ))}
                                </ul>
                            )}

                            <div className="explorer-tech">
                                {project.tech?.map((technology) => (
                                    <span key={technology}>{technology}</span>
                                ))}
                            </div>

                            <div className="explorer-actions">
                                {project.github ? (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                                        <i className="bx bxl-github" aria-hidden="true" /> Repository
                                    </a>
                                ) : (
                                    <span className="explorer-unavailable">Repository link unavailable</span>
                                )}
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                        <i className="bx bx-link-external" aria-hidden="true" /> Live demo
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectExplorer;
