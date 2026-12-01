
import { useEffect, useState } from "react";

import brandsData from "../../consts/brands";
import BrandStorySkeleton from "./BrandStorySkeleton";

function BrandsSection({
  brands = brandsData,
  visibleCount = 4,
  remainingCount = 246,
}) {
  // حالة التحميل
  const [loading, setLoading] = useState(true);


  // محاكاة تحميل البيانات
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);


  // أول ثلاثة براندات
  const visibleBrands = brands.slice(0, visibleCount);


  // عرض Skeleton أثناء التحميل
  if (loading) {
    return (
      <section className="section-container py-12">
        <BrandStorySkeleton />
      </section>
    );
  }

  return (
    <section className="section-container py-12">

      {/* عنوان القسم */}
      <div className="mb-8 text-center">

        <span className="section-eyebrow">
          OUR BRANDS
        </span>

        <h2 className="section-title">
          Discover Your Favorite Brands
        </h2>

        <p className="section-description">
          Explore beauty from the brands you love.
        </p>

      </div>

      <div className="flex items-start justify-center gap-5 sm:gap-10">

        {visibleBrands.map((brand) => (
          <button
            key={brand.id}
            type="button"
            className="group flex flex-col items-center gap-3"
            aria-label={`Explore ${brand.name}`}
          >
            {/* الدائرة */}
            <div
              className="
                relative flex h-[76px] w-[76px]
                items-center justify-center
                rounded-full 
                bg-white p-3
                shadow-sm
                transition-all duration-300
                group-hover:-translate-y-1
                group-hover:border-[#E9C9C9]
                group-hover:shadow-md
                sm:h-[90px] sm:w-[90px]
              "
            >
              <img
                src={brand.logo}
                alt={brand.name}
                loading="lazy"
                className="
                  h-full w-full object-contain
                  transition-transform duration-300
                  group-hover:scale-110
                "
              />
            </div>

            {/* اسم البراند */}
            <span className="text-lg font-medium text-neutral-700">
              {brand.name}
            </span>
          </button>
        ))}

        <button
          type="button"
       
          className="group flex flex-col items-center gap-3"
        >
          <div
            className="
              flex h-[76px] w-[76px]
              items-center justify-center
              rounded-full border-2 border-dashed
              border-[#D9B7B7]
              bg-[#FBEFF1]
              text-lg font-semibold text-[#9A6969]
              transition-all duration-300
              group-hover:-translate-y-1
              group-hover:border-solid
              group-hover:bg-[#F5E3E6]
              group-hover:shadow-md
              sm:h-[90px] sm:w-[90px]
            "
          >
            +{remainingCount}
          </div>

          <span className="text-xs font-medium text-neutral-700">
            View All
          </span>
        </button>

      </div>     

    </section>
  );
}

export default BrandsSection;