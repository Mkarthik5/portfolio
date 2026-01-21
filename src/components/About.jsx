function About() {
    return (
      <section id="about" style={styles.container}>
        <h2 style={styles.title}>About Me</h2>
  
        <p style={styles.text}>
          I’m a Full Stack Developer with 3+ years of experience building scalable
          systems and production web applications across e-commerce and enterprise
          platforms. I enjoy working across the stack — designing backend REST APIs,
          data models, cloud deployments, and modern frontend interfaces using React.
        </p>
  
        <p style={styles.text}>
          My experience spans backend engineering, authentication, payments,
          inventory, order management, system integrations, cloud resources, and CI/CD.
          I like solving real business problems through well-designed software,
          performance improvements, and clean architecture.
        </p>
  
        <p style={styles.text}>
          Outside of work, I experiment with distributed systems, cloud services,
          and developer tooling — especially anything that improves developer ergonomics or automation.
        </p>
      </section>
    );
  }
  
  const styles = {
    container: { padding: "80px 10%" },
    title: { fontSize: "2rem", fontWeight: 700, marginBottom: "24px" },
    text: {
      maxWidth: "800px",
      marginBottom: "16px",
      lineHeight: 1.6,
      opacity: 0.9,
    },
  };
  
  export default About;
  