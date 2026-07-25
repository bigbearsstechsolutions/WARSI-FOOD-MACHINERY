import { Link } from "react-router-dom";

const solutionCards = [
  { icon: "cyclone", title: "Mixing Solutions", desc: "Homogeneous blending for high-viscosity food materials with variable speed controls.", to: "/products" },
  { icon: "local_fire_department", title: "Frying Systems", desc: "Continuous frying technology with advanced oil filtration and temperature precision.", to: "/products" },
  { icon: "oven_gen", title: "Roasting Tech", desc: "Uniform heat distribution for nuts, grains, and spices with moisture control.", to: "/products" },
  { icon: "inventory_2", title: "Packing Automation", desc: "High-speed weighing and sealing systems for various packaging formats.", to: "/products" },
];

const reliabilityPoints = [
  { icon: "check_circle", title: "SS 304 Grade Stainless Steel", desc: "Maximum hygiene and corrosion resistance for long-term industrial use." },
  { icon: "energy_savings_leaf", title: "Energy Efficient Drives", desc: "Optimized power consumption with high-torque, variable frequency motors." },
  { icon: "settings_suggest", title: "PLC Intelligent Control", desc: "Seamless automation with customizable recipe management and safety locks." },
];

export default function Home() {
  return (
    <main className="mt-[64px]">

      {/* ── HERO ── */}
      <section className="relative industrial-gradient overflow-hidden">
        <div className="max-w-container-max mx-auto px-4 sm:px-6 w-full py-12 sm:py-16 lg:py-20">

          {/* Text block */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#271901] rounded-full border border-[#dec29a] mb-5">
              <span className="material-symbols-outlined text-[#fcdeb5] text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
              <span className="text-[#fcdeb5] text-[11px] font-bold uppercase tracking-widest">Industrial Standard SS 304</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-4">
              Next-Gen Food <span className="text-tertiary-fixed">Automation</span>
            </h2>

            <p className="text-base sm:text-lg text-primary-fixed-dim leading-relaxed mb-6">
              Precision-engineered machinery designed for peak performance, hygiene, and durability. Elevate your production line with Warsi technical excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="bg-tertiary-fixed text-[#271901] font-semibold text-sm px-6 py-3 rounded-lg text-center machined-edge hover:opacity-90 transition-all active:scale-95">
                Request Quote
              </Link>
              <Link to="/products" className="border border-outline text-white font-semibold text-sm px-6 py-3 rounded-lg text-center hover:bg-white/5 transition-all">
                View Catalog
              </Link>
            </div>
          </div>

          {/* Hero image — below text on mobile, beside on lg */}
          <div className="mt-10 lg:absolute lg:right-6 lg:top-1/2 lg:-translate-y-1/2 lg:w-[45%] lg:mt-0">
            <div className="relative rounded-xl overflow-hidden border border-white/10 machined-edge shadow-2xl aspect-square max-w-sm mx-auto lg:max-w-none">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO2Wg5XE2e7BNJQ1lgRd30bK6Z_holwii7HVmdXrHRNNKU6PYZ_0SijaGy2qmqxT7KXV4HmJsF7K3eY1DV8U7_8UX7A77dw83Ngl2vOJKBxGSSV7Mkyutb1ldB2u6xpQGfvJsyR0J2ubsJbsP9MI-7zyWdUHKqt3zDFBU00PdogzWhvZnJTAS_MKAwsjBp2QLqf9jlMSSD6zg5HYfsOFI9a81W89yJbgm90bGK-sh0a19BXzRfpIkwinz0yLBr6EhiAWFba9knEbM"
                alt="Industrial food processing machine"
              />
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md p-4 border border-white/10 rounded-lg">
                <div className="text-tertiary-fixed text-[10px] font-bold mb-1 uppercase">Operational Efficiency</div>
                <div className="text-white text-xl font-bold">99.9% Uptime</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-tertiary-fixed/5 to-transparent pointer-events-none" />
      </section>

      {/* ── FEATURED SOLUTIONS ── */}
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-container-max mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-10">
            <span className="text-on-primary-fixed-variant text-[11px] font-bold uppercase tracking-widest">Our Expertise</span>
            <h3 className="text-2xl sm:text-3xl font-bold mt-1">Featured Solutions</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {solutionCards.map((card) => (
              <div key={card.title} className="group bg-surface-container border border-outline-variant p-5 rounded-xl hover:border-tertiary-fixed transition-all duration-300">
                <div className="w-11 h-11 bg-primary-container flex items-center justify-center rounded mb-4 group-hover:bg-tertiary-fixed transition-colors">
                  <span className="material-symbols-outlined text-white group-hover:text-[#271901]">{card.icon}</span>
                </div>
                <h4 className="font-bold text-lg mb-2">{card.title}</h4>
                <p className="text-on-surface-variant text-sm mb-4 leading-relaxed">{card.desc}</p>
                <Link to={card.to} className="text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Learn More <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENGINEERED FOR RELIABILITY ── */}
      <section className="py-12 sm:py-16 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6">Engineered for Reliability</h3>
              <div className="space-y-5">
                {reliabilityPoints.map((pt) => (
                  <div key={pt.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded bg-primary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{pt.icon}</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-primary">{pt.title}</h5>
                      <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant flex flex-col items-center text-center">
                <span className="text-primary font-extrabold text-4xl sm:text-5xl">15+</span>
                <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest mt-1">Years of Excellence</span>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant flex flex-col items-center text-center">
                <span className="text-primary font-extrabold text-4xl sm:text-5xl">200+</span>
                <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest mt-1">Global Clients</span>
              </div>
              <div className="col-span-2 relative h-40 sm:h-48 rounded-xl overflow-hidden border border-outline-variant">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2k4qUFKBIXccAn2lz4SqaeYX1DQxOEBMM9ENKgtzA7m2yCS4uVkvUJylrqS1aHQ-g5Xtpj69c8E49IpUgiYudYIrm7KziJRUwoEEuLRucdFdmpjhyZhTrYXcw2ZMax5jnxwJcXCbgHhw11PS_nCBC5fa3AjSSUaQfj8zK282n_2sHYzlTIiqyNkhrtU8OAy5i0mjmL0F5Hfw0LpD0TEo4j4oDVM-kcSbRC5HrFLVZHX56UPfj4K_6caAJS6BBalTsu06BGYMjvE8"
                  alt="Machined stainless steel"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-12 sm:py-16 industrial-gradient">
        <div className="max-w-container-max mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Automate Your Success?</h3>
            <p className="text-primary-fixed-dim text-base sm:text-lg mb-8">
              Consult with our engineering experts to find the perfect machinery configuration for your production needs.
            </p>
            <Link to="/contact" className="inline-block bg-tertiary-fixed text-[#271901] font-bold text-lg px-10 py-4 rounded-lg machined-edge safety-orange-glow hover:scale-105 transition-transform active:scale-95">
              Request a Quote Now
            </Link>
            <p className="text-on-primary-container text-xs font-semibold mt-4">Responds within 24 business hours.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
