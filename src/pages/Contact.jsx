import { useState } from "react";
import toast, {Toaster} from 'react-hot-toast' 

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", machine: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("idle");
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handleSubmit = async (e) =>{
    e.preventDefault();
    if(!form.name || !form.email) return;
    setStatus("loading")
    try {
      const res = await fetch("https://api.web3forms.com/submit",{
        method : "POST",
        headers : {"Content-Type": "application/json"},
        body : JSON.stringify({
          access_key : "a4a98409-2575-418f-a898-e5c1c3b9fc32",
          ...form
        })
      })

      const data = await res.json();

      if(data.success){
        toast.success('Thank for your inquiry')
        setSubmitted(true)
        e.target.reset()
      }else {
        setStatus("error")
      }
    } catch (error) {
      console.error(error)
      setStatus("error")
    }
  }
  return (
    <>
    
    <Toaster position="top-right" />
    <main className="mt-[64px] pb-12">
      {/* Header */}
      <div className="industrial-gradient py-10 px-4 sm:px-6">
        <div className="max-w-container-max mx-auto">
          <span className="text-tertiary-fixed text-[11px] font-bold uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl font-extrabold text-white mt-1">Request a Quote</h2>
          <p className="text-primary-fixed-dim mt-2 text-sm sm:text-base leading-relaxed max-w-lg">
            Tell us about your production requirements and our team will respond within 24 hours.
          </p>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-4 sm:px-6 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Contact Info */}
          <div className="space-y-5">
            {[
              { icon: "location_on", title: "Address", lines: ["Lal kuwa main road ,Ghaziabad , U.P. - 201301, India"] },
              { icon: "call", title: "Phone", lines: ["+91 80768 77126", "+91 94112 08858"] },
              { icon: "mail", title: "Email", lines: ["warsifoodmachinery@gmail.com"] },
              { icon: "schedule", title: "Working Hours", lines: ["Mon – Sat: 9 AM – 6 PM", "Sunday: Closed"] },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex-shrink-0 w-9 h-9 bg-primary-container rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-[18px]">{item.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-[11px] uppercase tracking-wide text-on-surface-variant mb-0.5">{item.title}</h4>
                  {item.lines.map((line) => <p key={line} className="text-sm text-on-surface">{line}</p>)}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-outline-variant shadow-sm p-5 sm:p-6">
          <form onSubmit={handleSubmit}>
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-14 h-14 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-tertiary-fixed text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <h3 className="font-bold text-2xl text-primary mb-2">Inquiry Sent!</h3>
                <p className="text-on-surface-variant text-sm">Our team will contact you within 24 business hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", company: "", machine: "", message: "" }); }}
                  className="mt-6 text-sm font-semibold text-primary underline">
                  Send another inquiry
                </button>
              </div>
            ) : (
              <div>
                <h3 className="font-bold text-lg mb-5">Inquiry Form</h3>
                <div className="space-y-4">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant mb-1">Full Name *</label>
                      <input name="name" type="text" name="name" value={form.name} onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" required />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant mb-1">Email *</label>
                      <input name="email" type="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" required />
                    </div>
                  </div>
                  {/* Phone + Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant mb-1">Phone</label>
                      <input name="phone" type="tel" name="phone" value={form.phone} onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant mb-1">Company</label>
                      <input name="company" type="text" name="company" value={form.company} onChange={handleChange}
                        placeholder="Your company"
                        className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                    </div>
                  </div>
                  {/* Machine */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant mb-1">Machine of Interest</label>
                    <select name="machine" value={form.machine} onChange={handleChange}
                      className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary bg-white">
                      <option value="">Select a machine...</option>
                      <option>Namkeen Mixing Machine</option>
                      <option>Electric Batch Fryer</option>
                      <option>Puff Roaster Machine</option>
                      <option>Pouch Packing Machine</option>
                      <option>Custom / Other</option>
                    </select>
                  </div>
                  {/* Message */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant mb-1">Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                      placeholder="Your requirements, capacity needs, questions..."
                      className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none" />
                  </div>
                  {status === 'error' &&(
                    <p className="text-red-500 text-sm text-centr">Something wrong</p>
                  )}
                  <button type="submit"
                    disabled = {status === "loading"}
                    className="w-full bg-primary-container text-on-primary font-bold text-sm py-3 rounded-lg machined-edge hover:opacity-90 transition-all active:scale-95">
                    Send Inquiry
                  </button>
                  <p className="text-[11px] text-on-surface-variant text-center">We respond within 24 business hours.</p>
                </div>
              </div>
            )}
          </form>
          </div>
        </div>
      </div>
    </main>
    </>
  );
}
