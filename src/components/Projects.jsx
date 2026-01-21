function Projects() {
    return (
      <section id="projects" style={styles.container}>
        <h2 style={styles.title}>Projects</h2>
  
        <div style={styles.grid}>
          
          {/* WATCHWAVE */}
          <div style={styles.card}>
            <h3 style={styles.name}>WatchWave</h3>
            <p style={styles.tagline}>Streaming Platform w/ AI Recommendations</p>
  
            <h4 style={styles.label}>Under the Hood</h4>
            <ul style={styles.techList}>
              <li>TMDB API for metadata & catalog</li>
              <li>OpenAI embeddings for AI recommendations</li>
              <li>Firebase Auth for secure sessions</li>
              <li>Redux for state management</li>
            </ul>
  
            <h4 style={styles.label}>Tech</h4>
            <p style={styles.tech}>React • OpenAI • Redux • Firebase • TMDB</p>
  
            <a href="https://github.com/Mkarthik5/WatchWave" target="_blank" rel="noreferrer" style={styles.button}>
              GitHub
            </a>
          </div>
  
          {/* CAREER CONNECT */}
          <div style={styles.card}>
            <h3 style={styles.name}>Career Connect</h3>
            <p style={styles.tagline}>Job Portal w/ Dashboards & Auth</p>
  
            <h4 style={styles.label}>Under the Hood</h4>
            <ul style={styles.techList}>
              <li>Role-based login & JWT auth</li>
              <li>Dashboard analytics</li>
              <li>Lazy loading & pagination</li>
              <li>MongoDB for data models</li>
            </ul>
  
            <h4 style={styles.label}>Tech</h4>
            <p style={styles.tech}>MERN • Redux • JWT • MongoDB</p>
  
            <a href="https://github.com/Mkarthik5/Career-Connect" target="_blank" rel="noreferrer" style={styles.button}>
              GitHub
            </a>
          </div>
  
          {/* E-WALLET EXPRESS */}
          <div style={styles.card}>
            <h3 style={styles.name}>E-Wallet Express</h3>
            <p style={styles.tagline}>Distributed Payments Microservice</p>
  
            <h4 style={styles.label}>Under the Hood</h4>
            <ul style={styles.techList}>
              <li>Kafka for async event processing</li>
              <li>Redis for caching</li>
              <li>Docker-based microservices</li>
              <li>Secure transaction pipelines</li>
            </ul>
  
            <h4 style={styles.label}>Tech</h4>
            <p style={styles.tech}>Spring Boot • Kafka • Redis • Docker</p>
  
            <a href="https://github.com/Mkarthik5/E-Wallet-Express" target="_blank" rel="noreferrer" style={styles.button}>
              GitHub
            </a>
          </div>
  
        </div>
      </section>
    );
  }
  
  const styles = {
    container: { padding: "80px 10%" },
    title: { textAlign: "center", fontSize: "2rem", marginBottom: "30px" },
    grid: { display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))" },
    card: { background: "var(--bg)", padding: "24px", borderRadius: "10px", boxShadow: "0 4px 14px rgba(0,0,0,0.08)" },
    name: { fontWeight: 600, fontSize: "1.2rem" },
    tagline: { opacity: 0.9, marginBottom: "10px" },
    label: { marginTop: "10px", fontWeight: 600, fontSize: "0.9rem" },
    techList: { marginLeft: "18px", lineHeight: 1.5 },
    tech: { opacity: 0.85, marginTop: "4px" },
    button: { marginTop: "12px", display: "inline-block", padding: "8px 14px", background: "var(--accent)", color: "#fff", borderRadius: "6px", textDecoration: "none" }
  };
  
  export default Projects;
  