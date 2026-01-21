import { FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="hero" style={styles.container}>
      
      <motion.h1
        style={styles.name}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        Hi, I'm Bala Karthik Reddy 👋
      </motion.h1>

      <motion.h2
        style={styles.role}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Full Stack Developer
      </motion.h2>

      <motion.p
        style={styles.tagline}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        Full Stack Developer focused on APIs, cloud, and production systems.
      </motion.p>

      <div style={styles.links}>
        <a
          href="https://www.linkedin.com/in/karthikmaramreddy/"
          target="_blank"
          rel="noreferrer"
          style={styles.link}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/Mkarthik5"
          target="_blank"
          rel="noreferrer"
          style={styles.link}
        >
          GitHub
        </a>
      </div>

      <a href="/resume.pdf" download style={styles.resumeButton}>
        <FaDownload style={{ marginRight: "8px" }} />
        Download Resume
      </a>
    </section>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "120px 12% 80px",
  },
  name: {
    fontSize: "3rem",
    fontWeight: "bold",
  },
  role: {
    fontSize: "1.8rem",
    fontWeight: 600,
    marginTop: "10px",
    color: "#0077FF",
  },
  tagline: {
    fontSize: "1.1rem",
    marginTop: "15px",
    maxWidth: "650px",
    marginLeft: "auto",
    marginRight: "auto",
    opacity: 0.9,
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "25px",
    marginBottom: "10px",
  },
  link: {
    fontSize: "1rem",
    color: "#0077FF",
    textDecoration: "none",
    fontWeight: 500,
  },
  resumeButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "20px",
    padding: "10px 20px",
    background: "#0077ff",
    color: "#fff",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: 500,
  },
};

export default Hero;
