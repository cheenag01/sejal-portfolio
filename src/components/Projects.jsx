import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "SymphonyX — Academic Management System",
      description: "Designed and deployed 30+ features. Developed efficient RESTful APIs reducing response time by 30%. Built scalable microservices using Spring Boot and Redis. Optimized MySQL queries enhancing data retrieval by 40%. Implemented Redis caching improving system responsiveness by 40%.",
      tech: ["Java", "Spring Boot", "PostgreSQL", "Redis", "JPA", "Hibernate"],
      date: "Mar 2023 - Present"
    },
    {
      title: "LSAcademia (Migrated to SymphonyX)",
      description: "Manages the complete academic cycle of students — lectures, labs, tutorials. Designed and deployed 35+ features aligned with client requirements along with resolving bugs. Designed several reports using JASPER Reports and TIBCO.",
      tech: ["Java", "Java 8", "EJB", "PostgreSQL", "MySQL", "JDBC", "JPA", "Hibernate"],
      date: "Sep 2023 - Present"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title reveal">Projects</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card reveal" data-delay={index * 150} key={index}>
              <div className="project-header">
                <div className="folder-icon">📁</div>
                <span className="project-date">{project.date}</span>
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
              <div className="project-footer">
                <ul className="project-tech-list">
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
