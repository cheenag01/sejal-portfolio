import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title reveal">Experience & Education</h2>

        <div className="timeline-container">
          <div className="timeline-column">
            <h3 className="timeline-title reveal" data-delay="100">Experience</h3>

            <div className="timeline-item reveal-left" data-delay="200">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Aug 2022 - Present</span>
                <h4>Senior Software Engineer</h4>
                <p className="timeline-company">Libsys Ltd. | Gurugram, Haryana</p>
                <ul>
                  <li>Developed and optimized 20+ RESTful APIs, improving response times by 30% for 50,000+ users</li>
                  <li>Spearheaded deployment of LSAcademia and SymphonyX, reducing time-to-market by 40%</li>
                  <li>Reduced production downtime by 25% through complex issue troubleshooting</li>
                  <li>Led database optimization improving query performance by 50% using PostgreSQL and Redis</li>
                  <li>Implemented comprehensive testing reducing post-deployment issues by 30%</li>
                </ul>
              </div>
            </div>

            <div className="timeline-item reveal-left" data-delay="350">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Feb 2022 – Aug 2022</span>
                <h4>Data Structure & Algorithm Mentor</h4>
                <p className="timeline-company">Pepcoding | Remote</p>
                <ul>
                  <li>Resolved 250+ online queries with clear, concise solutions</li>
                  <li>Achieved top-rated 4.8/5 feedback score for effective mentoring</li>
                  <li>Emphasized efficient time and space complexity explanations</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="timeline-column">
            <h3 className="timeline-title reveal" data-delay="100">Education</h3>

            <div className="timeline-item reveal-right" data-delay="250">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Dec 2024 - Dec 2026</span>
                <h4>Masters of Computer Applications (MCA)</h4>
                <p className="timeline-company">Indira Gandhi National Open University, Delhi</p>
              </div>
            </div>

            <div className="timeline-item reveal-right" data-delay="400">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">Jul 2018 - Jun 2021</span>
                <h4>B.Sc in Computer Science</h4>
                <p className="timeline-company">Mata Sundri College For Women, University of Delhi</p>
                <p className="timeline-desc">🏆 Ranked 1st in Intra-College Coding Competition — May 2021</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
