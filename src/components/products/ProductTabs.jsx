import { useEffect, useState } from "react";

// بيانات التبويبات
import { productTabs as defaultTabs } from "../../consts/productTabs";

// المكونات المشتركة
import ProductCard from "./ProductCard";
import ProductTabsSkeleton from "./ProductTabsSkeleton";

function ProductTabs({ tabs = defaultTabs, count = 4 }) {
  // تحديد التبويب النشط
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  // حالة التحميل
  const [loading, setLoading] = useState(true);

  // محاكاة تحميل البيانات
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // الحصول على بيانات التبويب الحالي
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  // التأكد من وجود تبويب صالح
  if (!currentTab) return null;

  return (
    <section className="section-container">
      {/* عنوان القسم */}
      <div className="section-header product-tabs-header">
        {/* <span className="section-eyebrow">{currentTab.eyebrow}</span> */}

        <h2 className="section-title">Discover Your Favorites</h2>

        <p className="section-description">{currentTab.description}</p>
      </div>

      {/* أزرار التبويبات */}
      <div
        className="mb-7 flex justify-center gap-3"
        role="tablist"
        aria-label="Product categories"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`
                rounded-full px-6 py-3
                font-english text-[13px] font-semibold
                transition-all duration-300
                ${
                  isActive
                    ? tab.id === "on-sale"
                      ? "bg-[#e11d48] text-white shadow-md"
                      : "bg-neutral-900 text-white shadow-md"
                    : "bg-transparent text-neutral-600 hover:bg-white/70"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* حاوية المنتجات */}
      <div
        key={currentTab.id}
        className={`
          rounded-3xl p-4
          transition-colors duration-500
          sm:p-6 md:p-8
          ${currentTab.background}
        `}
        role="tabpanel"
      >
        {/* Skeleton أثناء التحميل */}
        {loading ? (
          <ProductTabsSkeleton count={count} />
        ) : currentTab.products?.length > 0 ? (
          /* المنتجات */
          <div
            className="
              grid grid-flow-col auto-cols-[78%]
              gap-4 overflow-x-auto pb-3
              snap-x snap-mandatory
              md:grid-flow-row md:auto-cols-auto
              md:grid-cols-4 md:overflow-visible
              md:pb-0
            "
          >
            {currentTab.products.map((product) => (
              <div key={product.id} className="min-w-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          /* حالة عدم وجود منتجات */
          <p className="py-12 text-center text-text-secondary">
            No products available.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProductTabs;
