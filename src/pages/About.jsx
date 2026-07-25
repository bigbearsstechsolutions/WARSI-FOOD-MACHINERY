import { Link } from "react-router-dom";

const standards = [
  { title: "ISO 9001:2015", desc: "Certified quality management systems ensuring consistent product excellence." },
  { title: "Food Grade Standards", desc: "Strict adherence to SS 304 & 316 stainless steel materials for all food contact surfaces." },
  { title: "CE Certified", desc: "Compliance with European safety, health, and environmental protection requirements." },
];

const team = [
  { name: "Irfan Warsi", role: "Founder & Chief Engineer", icon: "engineering" },
  { name: "Sales Team", role: "Technical Sales Consultants", icon: "groups" },
  { name: "R&D Division", role: "Innovation & Design Engineers", icon: "science" },
];

const stats = [
  { value: "15+", label: "Years" },
  { value: "200+", label: "Clients" },
  { value: "50+", label: "Models" },
  { value: "24/7", label: "Support" },
];

export default function About() {
  return (
    <main className="mt-[64px] pb-12">

      {/* Hero */}
      <section className="relative h-64 sm:h-80 w-full flex items-end overflow-hidden">
        <div className="absolute inset-0 industrial-gradient" />
        <div className="relative z-10 px-4 sm:px-6 pb-8 max-w-container-max mx-auto w-full">
          <p className="text-[11px] font-bold text-tertiary-fixed mb-1 uppercase tracking-widest">Est. 2004</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Precision Engineering<br className="sm:hidden" /> Since 2004
          </h2>
        </div>
      </section>

      {/* Stats row */}
      <div className="bg-surface border-b border-outline-variant">
        <div className="max-w-container-max mx-auto px-4 sm:px-6 py-6 grid grid-cols-4 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <span className="text-primary font-extrabold text-2xl sm:text-4xl leading-none">{s.value}</span>
              <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wide mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="px-4 sm:px-6 py-8 bg-surface-container-low max-w-container-max mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-xl mb-2">Our Mission</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              To empower the global food industry with high-efficiency, hygienic processing solutions that minimize waste and maximize output through superior mechanical engineering.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-2">Our Vision</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              To be the worldwide standard in automated food machinery, recognized for our relentless pursuit of precision and commitment to sustainable manufacturing practices.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="px-4 sm:px-6 py-8 max-w-container-max mx-auto">
        <h3 className="font-bold text-xl text-primary mb-1 border-l-4 border-primary pl-3">Quality & Safety Standards</h3>
        <p className="text-on-surface-variant text-sm mb-5 ml-4 leading-relaxed">
          Built to exceed international safety and hygiene protocols.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {standards.map((std) => (
            <div key={std.title} className="bg-surface-container-low p-4 rounded-xl border border-outline-variant">
              <div className="w-9 h-9 bg-primary-container rounded-lg flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <h4 className="font-bold text-sm text-primary mb-1">{std.title}</h4>
              <p className="text-on-surface-variant text-xs leading-relaxed">{std.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-8 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-4 sm:px-6">
          <h3 className="font-bold text-xl mb-5 text-center">Our Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {team.map((member) => (
              <div key={member.name} className="bg-white border border-outline-variant rounded-xl p-5 text-center">
                <div className="w-14 h-14 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="material-symbols-outlined text-white text-[28px]">{member.icon}</span>
                </div>
                <h4 className="font-bold text-base">{member.name}</h4>
                <p className="text-on-surface-variant text-xs mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="bg-primary-container py-8 px-4 sm:px-6">
        <div className="max-w-container-max mx-auto">
          <h3 className="font-bold text-xl text-tertiary-fixed mb-5">Contact Our Headquarters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <h4 className="text-[10px] font-bold uppercase opacity-60 mb-1">Address</h4>
              <p className="text-sm">Industrial Area, Phase II</p>
              <p className="text-sm">Aligarh, U.P., India</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase opacity-60 mb-1">Phone</h4>
              <p className="text-sm">+91 9876 543 210</p>
              <p className="text-sm">+91 120 456 7890</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase opacity-60 mb-1">Email</h4>
              <p className="text-sm">info@warsifoodmachine.com</p>
              <div className="mt-3">
                <Link to="/contact" className="inline-block bg-tertiary-fixed text-[#271901] font-bold text-sm px-5 py-2.5 rounded-lg hover:opacity-90 transition-all">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
