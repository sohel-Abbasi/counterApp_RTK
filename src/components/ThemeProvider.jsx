import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function ThemeProvider({ children }) {
  const theme = useSelector((state) => state.counter.theme);

  console.log("Current theme:", theme);

  useEffect(() => {
    console.log("Applying theme:", theme);
    const root = document.documentElement;

    // Remove any existing theme classes
    root.classList.remove("light", "dark");

    // Add the current theme class
    root.classList.add(theme);

    // Set the color scheme
    root.style.colorScheme = theme;

    console.log("Document classes after update:", root.classList);
  }, [theme]);

  return <div className={theme}>{children}</div>;
}
