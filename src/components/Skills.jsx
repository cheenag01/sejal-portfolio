import React from 'react';
import './Skills.css';

const Skills = () => {
  const categories = [
    {
      title: "Languages",
      icon: "💻",
      skills: ["Java", "Java 8", "C++", "C"]
    },
    {
      title: "Frameworks",
      icon: "⚙️",
      skills: ["Spring Boot", "Hibernate", "EJB", "JPA"]
    },
    {
      title: "Databases",
      icon: "🗄️",
      skills: ["PostgreSQL", "MySQL", "SQL", "InfluxDB", "Redis"]
    },
    {
      title: "Tools & Cloud",
      icon: "☁️",
      skills: ["AWS", "Git", "GitLab", "Eclipse", "IntelliJ", "VS Code", "Gradle", "Tibco", "Jasper"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title reveal">Skills & Technologies</h2>
        <div className="skills-grid">
          {categories.map((category, index) => (
            <div className="skill-card reveal" data-delay={index * 120} key={index}>
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
              <div className="card-shimmer"></div>
            </div>
          ))}
        </div>

        <div className="certifications reveal" data-delay="150">
          <h3 className="cert-title">Awards & Achievements</h3>
          <div className="cert-grid">
            <div className="cert-card reveal-scale" data-delay="200">
              <div className="cert-icon">🏆</div>
              <div className="cert-info">
                <h4>Ranked 1st in Intra-College Coding Competition</h4>
                <p>Mata Sundri College, University of Delhi — May 2021</p>
              </div>
            </div>
            <div className="cert-card reveal-scale" data-delay="300">
              <div className="cert-icon">⭐</div>
              <div className="cert-info">
                <h4>4.8/5 Feedback Score — DSA Mentoring</h4>
                <p>Pepcoding — Top-rated mentor</p>
              </div>
            </div>
            <div className="cert-card reveal-scale" data-delay="400">
              <div className="cert-icon">🔧</div>
              <div className="cert-info">
                <h4>250+ Online Queries Resolved</h4>
                <p>Clear & concise technical solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
