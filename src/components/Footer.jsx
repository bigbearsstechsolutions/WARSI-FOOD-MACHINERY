import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary-container w-full py-10 px-4 sm:px-6 border-t border-outline">
      <div className="max-w-container-max mx-auto">
        {/* Brand */}
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-on-primary-container" style={{ fontSize: 22 }}>precision_manufacturing</span>
          <span className="font-bold text-xl text-on-primary-container">Warsi Food Machine</span>
        </div>
        <p className="text-on-primary-fixed-variant text-sm leading-relaxed mb-6 max-w-xs">
          Setting the global standard in precision food processing automation and hygiene engineering.
        </p>

        {/* Links grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <span className="text-tertiary-fixed font-bold text-xs uppercase tracking-wide">Products</span>
            <Link className="text-on-primary-fixed-variant text-sm hover:text-tertiary-fixed-dim underline" to="/products">Mixing Solutions</Link>
            <Link className="text-on-primary-fixed-variant text-sm hover:text-tertiary-fixed-dim underline" to="/products">Frying Systems</Link>
            <Link className="text-on-primary-fixed-variant text-sm hover:text-tertiary-fixed-dim underline" to="/products">Roasting Tech</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-tertiary-fixed font-bold text-xs uppercase tracking-wide">Company</span>
            <Link className="text-on-primary-fixed-variant text-sm hover:text-tertiary-fixed-dim underline" to="/about">About Us</Link>
            <Link className="text-on-primary-fixed-variant text-sm hover:text-tertiary-fixed-dim underline" to="/contact">Contact</Link>
            <Link className="text-on-primary-fixed-variant text-sm hover:text-tertiary-fixed-dim underline" to="/about">Standards</Link>
          </div>
          <div className="flex flex-col gap-2 col-span-2 sm:col-span-1">
            <span className="text-tertiary-fixed font-bold text-xs uppercase tracking-wide">Contact</span>
            <span className="text-on-primary-fixed-variant text-sm">Industrial Area, Phase II</span>
            <span className="text-on-primary-fixed-variant text-sm">info@warsifoodmachine.com</span>
            <div className="flex gap-3 mt-1">
              <span className="material-symbols-outlined text-tertiary-fixed cursor-pointer hover:opacity-80 text-[22px]">public</span>
              <span className="material-symbols-outlined text-tertiary-fixed cursor-pointer hover:opacity-80 text-[22px]">mail</span>
            </div>
          </div>
        </div>

        <span className="text-xs text-on-primary-fixed-variant opacity-60">
          © 2024 Warsi Food Machine. Industrial Grade Reliability.
        </span>
      </div>
    </footer>
  );
}
