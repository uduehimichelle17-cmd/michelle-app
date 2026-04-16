function Skills() {
  return (
    <section id="skills" style={styles.section}>
      <h2>Skills</h2>

      <p>HTML</p>
      <div style={styles.bar}><div style={{ width: "90%" }} /></div>

      <p>CSS</p>
      <div style={styles.bar}><div style={{ width: "80%" }} /></div>

      <p>React</p>
      <div style={styles.bar}><div style={{ width: "70%" }} /></div>
    </section>
  );
}

const styles = {
  section: { padding: "60px", textAlign: "center" },
  bar: {
    width: "200px",
    height: "10px",
    background: "#ddd",
    margin: "5px auto",
  },
};

export default Skills;