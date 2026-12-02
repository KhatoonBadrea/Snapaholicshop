import { useEffect, useState } from "react";

// بيانات التبويبات
import { productTabs as defaultTabs } from "../../consts/productTabs";

// المكونات المشتركة
import ProductCard from "./ProductCard";
import ProductTabsSkeleton from "./ProductTabsSkeleton";
import Carousel from "../shared/carousel/Carousel";

function ProductTabs({
  tabs = defaultTabs,
  count = 5,
  activeTab: selectedTab,
  onTabChange,
}) {
  // تحديد التبويب النشط
  const [internalActiveTab, setInternalActiveTab] = useState(tabs[0]?.id);
  const activeTab = selectedTab ?? internalActiveTab;

  const selectTab = (tabId) => {
    if (selectedTab === undefined) {
      setInternalActiveTab(tabId);
    }
    onTabChange?.(tabId);
  };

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
    <section id="sale" className="section-container">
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
              onClick={() => selectTab(tab.id)}
              id={tab.id === "on-sale" ? "on-sale" : undefined}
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
          <Carousel
            itemWidth={368}
            gap={16}
            className="product-tabs-carousel"
          >
            {currentTab.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Carousel>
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
