function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>Michelle</h2>
      <div>
        <a href="#about">About</a>
        <a href="#skills">|Skills</a>
        <a href="#projects">|Projects</a>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
  display: "flex",
  justifyContent: "space-between",
  padding: "20px",
  background: "#0f172a",
  color: "white",
  position: "fixed",   
  top: 0,
  width: "100%",
  zIndex: 1000         
}
  };

export default Navbar;