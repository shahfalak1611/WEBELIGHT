import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav style={{ padding: "10px", background: theme === "light" ? "#eee" : "#333", color: theme === "light" ? "#000" : "#fff" }}>
      <h3>My App</h3>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </nav>
  );
}

export default Navbar;
