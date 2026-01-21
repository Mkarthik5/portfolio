import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" style={styles.container}>
      <h2 style={styles.title}>Contact Me</h2>
      <p style={styles.subtitle}>Let's build something together 🚀</p>
      
      <div style={styles.list}>

        <a href="mailto:karthikreddy5954@gmail.com" style={styles.item}>
          <FaEnvelope style={styles.icon} /> 
          karthikreddy5954@gmail.com
        </a>

        <a href="tel:8562261846" style={styles.item}>
          <FaPhone style={styles.icon} /> 
          (856) 226-1846
        </a>

        <a 
          href="https://github.com/Mkarthik5" 
          target="_blank" 
          rel="noreferrer" 
          style={styles.item}
        >
          <FaGithub style={styles.icon} /> 
          github.com/Mkarthik5
        </a>

        <a 
          href="https://linkedin.com/in/karthikmaramreddy" 
          target="_blank" 
          rel="noreferrer" 
          style={styles.item}
        >
          <FaLinkedin style={styles.icon} /> 
          linkedin.com/in/karthikmaramreddy
        </a>
      </div>

      <a 
        href="mailto:karthikreddy5954@gmail.com" 
        style={styles.cta}
        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
      >
        Send an Email
      </a>
    </section>
  );
}

const styles = {
  container: {
    padding: "80px 10%",
  },
  title: {
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 700,
  },
  subtitle: {
    textAlign: "center",
    opacity: 0.8,
    marginBottom: "32px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    maxWidth: "500px",
    margin: "0 auto",
    alignItems: "flex-start",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "var(--text)",
    opacity: 0.9,
    textDecoration: "none",
    fontSize: "1rem",
    transition: "opacity 0.2s ease, transform 0.15s ease",
  },
  icon: {
    color: "var(--accent)",
    fontSize: "1.2rem",
  },
  cta: {
    display: "inline-block",
    padding: "10px 18px",
    background: "var(--accent)",
    color: "#fff",
    borderRadius: "8px",
    fontWeight: 500,
    textDecoration: "none",
    margin: "32px auto 0",
    transition: "transform 0.2s ease",
  }
};

export default Contact;
