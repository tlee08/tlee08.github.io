import { Link } from "react-router";
import type { ThemeName } from "~/themes";

const OPTIONS: { id: ThemeName; label: string }[] = [
  { id: "editorial", label: "Editorial" },
  { id: "dark", label: "Dark" },
  { id: "bold", label: "Bold" },
  { id: "experimental", label: "Experimental" },
];

export function ThemeSwitcher({ current }: { current: ThemeName }) {
  return (
    <nav className="theme-switcher" aria-label="Theme switcher">
      {OPTIONS.map((option) => (
        <Link
          key={option.id}
          to={`/${option.id}`}
          className={`theme-switcher__link${current === option.id ? " is-active" : ""}`}
          aria-current={current === option.id ? "page" : undefined}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}
