import "../styles/experience.css";

function Experience() {
  return (
    <section id="experience" className="experience-container">
      <h2>Experience</h2>

      <div className="experience-item">
        <h3>Full Stack Developer — Agilant Solutions</h3>
        <p>Mar 2025 – Present</p>

        <p className="exp-summary">
          Worked across multiple TOGa platforms (Commerce, Desk, View, Supply, IQ)
          focusing on backend workflows, automation, data modeling, and improving
          UI responsiveness for 85,000+ users.
        </p>

        <h4>Key Contributions</h4>
        <ul>
          <li>Enabled Talos AI bot automation for ticketing workflows</li>
          <li>Designed relational schemas & integrated NetSuite workflows</li>
          <li>Scaled React UI components and reduced load overhead</li>
          <li>Implemented CI/CD deployment pipelines w/ AWS (EC2, S3, RDS)</li>
          <li>Improved observability and production stability</li>
        </ul>

        <h4>Tech Stack</h4>
        <p className="exp-tech">
          React • TypeScript • Node • MySQL • NetSuite • AWS • CI/CD • REST APIs
        </p>
      </div>

      <div className="experience-item">
        <h3>Full Stack Developer — Docubyte Software Solutions (AJIO)</h3>
        <p>Jun 2020 – Aug 2022</p>

        <p className="exp-summary">
          Built backend services for e-commerce operations including cart,
          checkout, payments, and order management with microservice-oriented design.
        </p>

        <h4>Key Contributions</h4>
        <ul>
          <li>Developed REST APIs with Spring Boot</li>
          <li>Optimized PostgreSQL & MongoDB queries</li>
          <li>Improved frontend rendering through lazy loading</li>
          <li>Worked with distributed workflows for inventory & checkout</li>
        </ul>

        <h4>Tech Stack</h4>
        <p className="exp-tech">
          Spring Boot • PostgreSQL • MongoDB • React • Docker
        </p>
      </div>
    </section>
  );
}

export default Experience;
