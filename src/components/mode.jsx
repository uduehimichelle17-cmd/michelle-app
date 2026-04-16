import { useState } from "react";

function Mode() {
  const [dark, setDark] = useState(false);

  const toggleMode = () => {
    setDark(!dark);
    document.body.style.background = dark ? "white" : "#121212";
    document.body.style.color = dark ? "black" : "white";
  };

  return (
    <button onClick={toggleMode} style={{ position: "fixed", top: 16, right: 16 }}>
      Toggle Mode
    </button>
  );
}

export default Mode;