import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppConfigContext } from "../../context/AppConfigContext";

const ProductGrid = ({ title, source, cta }) => {
  const { data, config } = useContext(AppConfigContext);
  const navigate = useNavigate();
  const { theme, labels } = config; // Labels pulled from config
  
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const products = data[source] || [];
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-12">
      {/* Search & Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-100 dark:border-stone-800 pb-8">
        <div>
          <h2 className={`${theme.fontPrimary} text-4xl text-stone-900 dark:text-white`}>
            {title}
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-2">
            {filteredProducts.length} {labels?.itemsCount}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder={labels?.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-stone-50 dark:bg-stone-900 border-none rounded-full px-6 py-3 text-xs focus:ring-1 focus:ring-stone-300 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filter */}
        <aside className="w-full lg:w-48 space-y-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">
            {labels?.categoryHeading}
          </p>
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[10px] font-black uppercase tracking-widest text-left px-4 py-3 rounded-xl transition-all ${
                  selectedCategory === cat
                    ? `${theme.primary} text-white shadow-lg`
                    : "text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Grid Section */}
        <div className="flex-grow">
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100 dark:bg-stone-800 mb-4 transition-all duration-500 group-hover:shadow-2xl">
                  <span className="absolute top-4 left-4 z-10 bg-stone-800 text-white text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-widest">
                    {item.category}
                  </span>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="font-bold text-xl tracking-tight text-stone-900 dark:text-white uppercase">
                  {item.name}
                </h3>
                <p className="text-2xl font-bold text-stone-600 dark:text-stone-400">
                  {item.price}
                </p>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className={`py-20 text-center text-stone-400 italic ${theme.fontPrimary} text-xl`}>
              {labels?.noResults}
            </div>
          )}
        </div>
      </div>

      {/* CTA Button */}
      {cta && !search && selectedCategory === "All" && (
        <div className="flex justify-center mt-16">
          <button
            onClick={() => navigate(cta.path)}
            className="px-12 py-4 rounded-full border border-stone-800 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-stone-800 hover:text-white transition-all duration-500"
          >
            {cta.label}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;