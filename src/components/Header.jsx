function Header() {
    return (
      <header style={styles.header}>
        <nav style={styles.nav}>
          <a href="#hero">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
    );
  }
  
  const styles = {
    header: {
      position: "fixed",
      top: 0,
      width: "100%",
      background: "#fff",
      borderBottom: "1px solid #eee",
      zIndex: 999,
    },
    nav: {
      display: "flex",
      gap: "20px",
      padding: "15px 12%",
      fontWeight: "500",
    },
  };
  
  export default Header;
  