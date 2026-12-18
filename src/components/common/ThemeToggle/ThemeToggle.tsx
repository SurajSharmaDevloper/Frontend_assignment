import { SunIcon, MoonIcon } from "@phosphor-icons/react";
import { useTheme } from "@/context/useTheme";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className="theme-toggle-thumb">
        {isDark ? (
          <MoonIcon size={12} weight="bold" />
        ) : (
          <SunIcon size={12} weight="bold" />
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;
