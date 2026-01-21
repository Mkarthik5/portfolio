function Skills() {
    return (
      <section id="skills" style={styles.container}>
        <h2 style={styles.title}>Technical Skills</h2>
  
        {/* BACKEND */}
        <div style={styles.category}>
          <h3 style={styles.categoryTitle}>Backend</h3>
          <p style={styles.list}>
            Java • Spring Boot • Node.js • Express.js • PHP • REST APIs • Microservices • Authentication • Scheduling • Messaging
          </p>
        </div>
  
        {/* FRONTEND */}
        <div style={styles.category}>
          <h3 style={styles.categoryTitle}>Frontend</h3>
          <p style={styles.list}>
            React • TypeScript • JavaScript • Redux • Angular • Bootstrap • Tailwind • Responsive UI • State Management
          </p>
        </div>
  
        {/* CLOUD & DEVOPS */}
        <div style={styles.category}>
          <h3 style={styles.categoryTitle}>Cloud & DevOps</h3>
          <p style={styles.list}>
            AWS (EC2, S3, RDS) • Docker • Kubernetes • CI/CD • GitHub Actions • Pipelines • Monitoring • Deployments
          </p>
        </div>
  
        {/* DATABASES */}
        <div style={styles.category}>
          <h3 style={styles.categoryTitle}>Databases</h3>
          <p style={styles.list}>
            PostgreSQL • MySQL • MongoDB • Redis • Schema Design • Query Optimization
          </p>
        </div>
  
        {/* TOOLS & INTEGRATIONS */}
        <div style={styles.category}>
          <h3 style={styles.categoryTitle}>Tools & Integrations</h3>
          <p style={styles.list}>
            Git • GitHub • Bitbucket • Postman • Jira • ServiceNow • NetSuite • Talos AI • TMDB API • Firebase
          </p>
        </div>
  
        {/* TESTING & MONITORING (OPTIONAL BUT GOOD FOR MATURITY SIGNAL) */}
        <div style={styles.category}>
          <h3 style={styles.categoryTitle}>Testing & Monitoring</h3>
          <p style={styles.list}>
            Unit Testing • Logging • Error Tracking • Observability • Production Debugging
          </p>
        </div>
  
      </section>
    );
  }
  
  const styles = {
    container: {
      padding: "80px 10%",
    },
    title: {
      fontSize: "2rem",
      fontWeight: 700,
      marginBottom: "32px",
      textAlign: "center",
    },
    category: {
      marginBottom: "28px",
    },
    categoryTitle: {
      fontSize: "1.2rem",
      fontWeight: 600,
      marginBottom: "6px",
    },
    list: {
      opacity: 0.9,
      lineHeight: 1.55,
      maxWidth: "900px",
    },
  };
  
  export default Skills;
  