function OpenTo() {
    return (
      <section id="open-to" style={styles.container}>
        <h2 style={styles.title}>What I’m Open To</h2>
  
        <ul style={styles.list}>
          <li>Full Stack Developer</li>
          <li>Backend Developer</li>
          <li>Software Engineer</li>
        </ul>
  
        <p style={styles.note}>
          Open to full-time, contract, or remote opportunities globally.
          Comfortable working across teams, product, and engineering.
        </p>
      </section>
    );
  }
  
  const styles = {
    container: { padding: "60px 10%" },
    title: {
      fontSize: "1.8rem",
      fontWeight: 700,
      marginBottom: "16px",
    },
    list: {
      listStyle: "none",
      padding: 0,
      marginBottom: "12px",
      lineHeight: 1.5,
      fontWeight: 500,
    },
    note: { opacity: 0.85 },
  };
  
  export default OpenTo;
  