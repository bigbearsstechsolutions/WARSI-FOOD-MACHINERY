import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setDrawerOpen(false); }, [location.pathname]);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 py-3 bg-surface border-b border-outline-variant transition-shadow duration-300 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-primary flex-shrink-0" style={{ fontSize: 28 }}>precision_manufacturing</span>
          <h1 className="font-bold tracking-tight text-primary text-lg sm:text-xl truncate">Warsi Food Machine</h1>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}
              className={`text-sm font-semibold px-3 py-1.5 rounded transition-colors duration-200 ${location.pathname === link.to ? "text-primary" : "text-on-surface-variant hover:bg-surface-container-high"}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button onClick={() => setDrawerOpen(true)} className="material-symbols-outlined text-primary md:hidden p-1 active:scale-95 transition-transform flex-shrink-0">menu</button>
      </header>

      {/* Overlay */}
      {drawerOpen && <div className="fixed inset-0 bg-black/40 z-[55] backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />}

      {/* Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-[60] w-72 bg-surface-bright shadow-2xl transition-transform duration-300 ease-in-out ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-5 border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: 22 }}>precision_manufacturing</span>
            <h2 className="font-bold text-lg text-primary">Warsi Food Machine</h2>
          </div>
          <button onClick={() => setDrawerOpen(false)} className="material-symbols-outlined text-on-surface-variant p-1">close</button>
        </div>
        <nav className="flex flex-col p-3 gap-1">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 ${location.pathname === link.to ? "bg-secondary-container text-on-secondary-container font-semibold" : "text-on-surface-variant hover:bg-surface-container-highest"}`}>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
