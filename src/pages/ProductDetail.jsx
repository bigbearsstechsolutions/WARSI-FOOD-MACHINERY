import { useParams, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return <Navigate to="/products" replace />;

  const images = product.images || [product.image];

  return (
    <main className="mt-[64px] pb-12">

      {/* Back */}
      <div className="px-4 sm:px-6 max-w-container-max mx-auto pt-6">
        <Link to="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors mb-5">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Catalog
        </Link>
      </div>

      <div className="px-4 sm:px-6 max-w-container-max mx-auto">

        {/* Main Image */}
        <div className="relative w-full rounded-xl overflow-hidden border border-outline-variant bg-white mb-3" style={{ aspectRatio: "16/9" }}>
          <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full border shadow-sm flex items-center gap-1 ${product.badge.color}`}>
            {product.badge.icon && (
              <span className={`material-symbols-outlined text-[13px] ${product.badge.iconColor}`}>{product.badge.icon}</span>
            )}
            <span className="text-[11px] font-bold">{product.badge.text}</span>
          </div>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 mb-5">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeImg === i ? "border-primary" : "border-outline-variant"}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Name + desc */}
        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-2">{product.name}</h2>
        <p className="text-on-surface-variant text-sm sm:text-base mb-6 leading-relaxed">{product.description}</p>

        {/* Specs */}
        <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-3 border-b border-outline-variant pb-2">
          Technical Specifications
        </h3>
        <div className="grid grid-cols-2 gap-2 mb-6">
          {product.specs.map((spec) => (
            <div key={spec.label} className="bg-surface-container rounded-lg p-3 border border-outline-variant">
              <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wide mb-1">{spec.label}</div>
              <div className="font-bold text-sm text-primary">{spec.value}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-3 border-b border-outline-variant pb-2">
          Key Features
        </h3>
        <div className="space-y-3 mb-8">
          {product.features.map((feat) => (
            <div key={feat} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded bg-primary-container flex items-center justify-center mt-0.5">
                <span className="material-symbols-outlined text-white text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
              </div>
              <p className="text-sm text-on-surface leading-relaxed">{feat}</p>
            </div>
          ))}
        </div>

        {/* Reliability section */}
        <div className="rounded-xl overflow-hidden border border-outline-variant mb-6">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKVyTPVI9tduoXjWF-fGK60LZJDjciv2TY-lqSox3fgZj5n3Gzg3VkudTeX5A1BnZQ5YXtmobBRqZzgPay1SF02HoMCZxr72rPztFrG-5SlcCs4oF-tSenaYMGlOH67A7bBFRLAHCjEEdoi5YlB-V5fwDETQJiAKoEmpQhwht0yJOZI4_TrdZBtuoT1xlgk-v3CWJ8DU5MqGPBzMF_I1R0hRJVzyqKXFLhCBGzU_4lWhI4QviTRm-0mXMfBYULIJoOHOf04snWkq0"
            alt="Machined details"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 bg-surface-container-low">
            <h3 className="text-lg font-bold text-primary mb-2">Engineered for Continuous Reliability</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Built for 24/7 operations. SS 304 internal chamber ensures zero crevices for bacterial growth, maintaining the highest food safety standards.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="industrial-gradient rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Interested in This Machine?</h3>
          <p className="text-primary-fixed-dim text-sm mb-5">Get a custom quote tailored to your production requirements.</p>
          <Link to="/contact"
            className="inline-block bg-tertiary-fixed text-[#271901] font-bold text-sm px-8 py-3 rounded-lg machined-edge safety-orange-glow hover:scale-105 transition-transform active:scale-95">
            Request a Quote
          </Link>
        </div>
      </div>
    </main>
  );
}
