import { useEffect, useState } from "react";
import { nav } from "../../assets";
import "./Navigation.scss";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  // highlight the link of the section that is currently on screen
  useEffect(() => {
    const ids = nav.links.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#home" className="nav__logo" onClick={() => handleClick("#home")}>
          <img src={nav.logo} alt="Elza Coffee" />
        </a>

        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav__panel ${open ? "is-open" : ""}`}>
          <div className="nav__icons">
            <button aria-label="Account">
              <img src={nav.accountIcon} alt="" />
            </button>
            <button aria-label="Cart">
              <img src={nav.cartIcon} alt="" />
            </button>
          </div>

          <ul className="nav__links">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav__link ${active === link.href ? "is-active" : ""}`}
                  onClick={() => handleClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
