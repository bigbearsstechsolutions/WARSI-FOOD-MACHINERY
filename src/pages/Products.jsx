import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function Products() {
  return (
    <main className="mt-[64px] pb-12">

      {/* Header */}
      <div className="px-4 sm:px-6 max-w-container-max mx-auto mt-8 mb-6 border-l-4 border-primary pl-4 py-1">
        <p className="text-[11px] font-bold text-secondary uppercase tracking-widest mb-1">Industrial Grade Solutions</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-primary">Product Catalog</h2>
      </div>

      {/* Product Grid — 1 col mobile, 2 col sm+ */}
      <div className="px-4 sm:px-6 max-w-container-max mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden machined-edge-light transition-all hover:border-primary">

            {/* Image */}
            <div className="h-48 sm:h-56 relative bg-white flex items-center justify-center p-4">
              <img className="max-h-full max-w-full object-contain" src={product.image} alt={product.name} />
              <div className={`absolute top-3 right-3 px-2 py-1 rounded-full border shadow-sm flex items-center gap-1 ${product.badge.color}`}>
                {product.badge.icon && (
                  <span className={`material-symbols-outlined text-[13px] ${product.badge.iconColor}`}>{product.badge.icon}</span>
                )}
                <span className="text-[11px] font-bold">{product.badge.text}</span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4 industrial-gradient-light">
              <h3 className="font-bold text-lg text-primary mb-1">{product.name}</h3>
              <div className="flex items-center gap-1 mb-4">
                <span className="material-symbols-outlined text-secondary text-[16px]">{product.capacityIcon}</span>
                <span className="text-xs font-semibold text-on-secondary-fixed-variant">{product.capacity}</span>
              </div>
              <Link
                to={`/products/${product.id}`}
                className="w-full py-2.5 bg-primary-container text-on-primary font-semibold text-sm rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95"
              >
                View Details
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Help Banner */}
      <div className="px-4 sm:px-6 max-w-container-max mx-auto mt-8">
        <div className="p-5 bg-secondary-fixed rounded-xl border border-secondary-fixed-dim shadow-sm flex flex-col gap-3">
          <span className="material-symbols-outlined text-primary text-[28px]">support_agent</span>
          <h4 className="font-bold text-xl text-on-secondary-fixed">Need Custom Specifications?</h4>
          <p className="text-sm text-on-secondary-fixed-variant leading-relaxed">
            Our engineering team can customize any machine to your specific plant layout and production requirements.
          </p>
          <Link to="/contact" className="text-sm font-semibold text-primary underline flex items-center gap-1">
            Speak to an Engineer
            <span className="material-symbols-outlined text-[15px]">call</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
