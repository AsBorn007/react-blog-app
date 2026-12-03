import { NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Posts", path: "/posts" },
  { name: "Register", path: "/register" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Firmer glass + shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const desktopLink = ({ isActive }) =>
    `relative px-4 py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none
     after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-300 motion-reduce:after:transition-none
     ${
       isActive
         ? "text-base-content after:scale-x-100"
         : "text-base-content/60 hover:text-base-content after:scale-x-0 hover:after:scale-x-50"
     }`;

  const mobileLink = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
      isActive
        ? "bg-primary/10 text-primary"
        : "text-base-content/70 hover:bg-base-200"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a1628] px-3 py-3 sm:px-6">
      <nav
        className={`mx-auto max-w-6xl rounded-2xl border border-transparent bg-base-100 transition-shadow duration-300 motion-reduce:transition-none ${
          scrolled ? "shadow-xl shadow-black/40" : "shadow-md shadow-black/20"
        }`}
        aria-label="Main"
      >
        <div className="flex h-16 items-center justify-between gap-4 px-3 sm:px-5">
          {/* Logo */}
          <NavLink
            to="/"
            end
            className="group flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            onClick={() => setMenuOpen(false)}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-xl font-black text-primary-content shadow-md shadow-primary/30 transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none">
              L
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              LBlog<span className="text-primary">.</span>
            </span>
          </NavLink>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} end={item.path === "/"} className={desktopLink}>
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <NavLink
              to="/register"
              className="btn btn-primary hidden h-10 min-h-0 gap-1.5 rounded-full border-0 px-5 shadow-md shadow-primary/25 transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-primary/35 motion-reduce:transition-none sm:inline-flex"
            >
              Get Started
              <ArrowUpRight size={16} aria-hidden="true" />
            </NavLink>

            <button
              type="button"
              className="btn btn-ghost btn-square md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none md:hidden ${
            menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
          aria-hidden={!menuOpen}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-1 border-t border-base-300/60 p-3">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={mobileLink}
                    onClick={() => setMenuOpen(false)}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <NavLink
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="btn btn-primary h-11 min-h-0 w-full gap-1.5 rounded-full border-0"
                >
                  Get Started
                  <ArrowUpRight size={16} aria-hidden="true" />
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;