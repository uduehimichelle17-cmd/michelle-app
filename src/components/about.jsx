function About() {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.card}>
        <h2>About Me</h2>
        <p>
          I'm a student learning React and building real-world projects step by step.
        </p>
      </div>
    </section>
  );
}

const styles = {
  section: { padding: "60px", textAlign: "center" },
  card: {
    padding: "20px",
    background: "#645050",
    display: "inline-block",
    borderRadius: "10px",
  },
};

export default About;