import { useTheme } from "../contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="contrast"
      type="button"
      onClick={toggleTheme}
      aria-label={`Turn ${theme === "dark" ? "light" : "dark"} mode on`}
      aria-pressed={theme === "dark"}
    >
      ◐
    </button>
  );
}
