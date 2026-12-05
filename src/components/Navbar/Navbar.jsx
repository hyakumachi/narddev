import { useEffect, useLayoutEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import "./Navbar.css";



const Navbar = ({ page }) => {
  const sections = [
    ["Home", page === "home" ? "#home" : "/#home"],
    ["Projects", "/projects/"],
    ["Certificates", "/certificates/"],
  ];
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("narddev-theme") === "light";
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  function toggleTheme() {
    setLight(!light);
    try {
      localStorage.setItem("narddev-theme", light ? "dark" : "light");
    } catch {
      // The theme still works for this visit when storage is unavailable.
    }
  }

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 10);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div id="home" className="navbar-container">
      <nav aria-label="Main navigation" className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="page-width">
          <div className="flex items-center gap-6 max-[400px]:gap-3 max-[400px]:text-sm">
            {sections.map(([label, href]) => {
              const id = label.toLowerCase();
              return (
                <a
                  key={id}
                  href={href}
                  aria-current={page === id ? "page" : undefined}
                  className="py-3 text-muted hover:text-ink focus-visible:text-ink aria-[current=page]:text-ink"
                >
                  {label}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Light mode"
            aria-pressed={light}
            title={light ? "Switch to dark mode" : "Switch to light mode"}
            className="flex size-10 cursor-pointer items-center justify-end rounded-md border-0 bg-transparent p-0 text-xl text-ink"
          >
            {light ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
