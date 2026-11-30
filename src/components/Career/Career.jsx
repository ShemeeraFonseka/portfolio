import React from "react";
import "./Career.css";

const experiences = [
  {
    id: 1,
    title: "Associate Software Engineer - UI/UX",
    company: "Seren It Services",
    date: "June 2026 – Present",
    responsibilities: [
      "Design intuitive, user-centered interfaces for system applications and websites in Figma, including wireframes, high-fidelity mockups, and interactive prototypes.",
      "Build and maintain reusable design systems and component libraries in Figma for visual consistency across products.",
      "Turn Figma designs into responsive, pixel-accurate web applications using React, so the final product matches the intended design.",
      "Develop modular, reusable React components that improve code maintainability and speed up development across projects.",
    ],
  },
  {
    id: 2,
    title: "Intern Software Developerr",
    company: "Flego Innovation",
    date: "July 2025 – June 2026",
    responsibilities: [
      "Assisted in developing responsive web applications by implementing front-end interfaces and supporting back-end functionalities.",
      "Worked with databases to store, retrieve, and manage application data efficiently across multiple projects. ",
      "Supported API integrations and authentication features to improve application functionality and user access management.",
      "Contributed to maintaining application reliability, responsiveness, and cross-platform compatibility. ",
    ],
  },
  {
    id: 3,
    title: "Trainee ICT Directorate",
    company: "Sri Lanka Customs",
    date: "January 2024 – July 2024",
    responsibilities: [
      "Converted UI/UX designs into responsive and interactive application interfaces to improve usability and user experience.",
      "Assisted in developing RESTful web services to support system integration and communication between internal platforms.",
      "Collaborated with development teams on internal software initiatives and enhancement tasks within government IT systems.",
      "Gained hands-on experience with enterprise-level IT infrastructure, application maintenance, and operational support processes.",
    ],
  },
];

const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" className="icon-svg">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" className="icon-svg">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const Career = () => (
  <section className="career-section" id="career">
    <div className="career-blob1" />
    <div className="career-blob2" />

    <div className="section-tag">Journey</div>
    <h2 className="section-heading">
      Work <span>Experience</span>
    </h2>
    <p className="section-sub">
      Companies and roles that shaped me as a developer.
    </p>

    <div className="timeline">
      {experiences.map((exp) => (
        <div className="tl-item" key={exp.id}>
          <div className="tl-node">
            <div className="tl-dot">
              <BriefcaseIcon />
            </div>
          </div>
          <div className="tl-body">
            <div className="tl-date">
              <CalendarIcon />
              {exp.date}
            </div>
            <div className="tl-card">
              <div className="tl-card-glow" />
              <h3 className="job-title">{exp.title}</h3>
              <div className="tl-divider" />
              <p className="company-name">{exp.company}</p>
              <ul className="resp-list">
                {exp.responsibilities.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Career;
