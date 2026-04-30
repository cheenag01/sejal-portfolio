import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title reveal">About Me</h2>
        <div className="about-content">
          <div className="about-text reveal" data-delay="100">
            <p>
              Versatile Senior Software Engineer with 4+ years of experience in Software Development, spanning
              back-end development, automation, frontend UI, REST APIs, and database layer consolidation.
            </p>
            <p>
              Currently working at Libsys Ltd., contributing to LMS (Library Management Systems) industry along with
              providing CRM and ERP solutions. I specialize in building scalable, high-performance systems that
              serve 50,000+ users with optimized response times and rock-solid reliability.
            </p>
            <div className="education-highlight reveal" data-delay="300">
              <div className="edu-icon">🎓</div>
              <div>
                <h4>B.Sc in Computer Science</h4>
                <p>Mata Sundri College, University of Delhi | 2018 - 2021</p>
              </div>
            </div>
            <div className="education-highlight reveal" data-delay="400">
              <div className="edu-icon">📚</div>
              <div>
                <h4>MCA (Masters of Computer Applications)</h4>
                <p>IGNOU | Dec 2024 - Dec 2026</p>
              </div>
            </div>
          </div>
          <div className="about-image reveal-right" data-delay="200">
            <div className="image-wrapper">
              <div className="placeholder-image">SM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
