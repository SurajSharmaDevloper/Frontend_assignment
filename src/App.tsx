import ThemeToggle from "@/components/common/ThemeToggle/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  return (
    <main className="app">
      <ThemeToggle />

      <h1>Wyrd Workspace</h1>

      <p className="app-description">Current theme: {theme}</p>

      <section className="theme-test-card">Theme testing card</section>
    </main>
  );
};

export default App;
