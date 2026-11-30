import { useEffect, useState } from "react";

// استيراد بيانات التصنيفات
import defaultCategories from "../../consts/categories";

// استيراد المكونات المشتركة
import CarouselSection from "../shared/carousel/CarouselSection";
import CarouselSkeleton from "../shared/skeleton/CarouselSkeleton";

// استيراد المكونات الخاصة بالتصنيفات
import CategoryCard from "./CategoryCard";
import CategorySkeleton from "./CategorySkeleton";

function CategoryCarousel({
  title = "Explore Categories",
  subtitle = "Discover your beauty essentials",
  eyebrow = "SHOP BY CATEGORY",
  count = 5,
  itemWidth = 248,
  gap = 14,
  categories = defaultCategories,
  onCategoryClick,
}) {
  // تحديد حالة التحميل
  const [loading, setLoading] = useState(true);

  // محاكاة تحميل البيانات مثل كاروسيل المنتجات
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    // تنظيف المؤقت عند إزالة المكون
    return () => clearTimeout(timer);
  }, []);

  // عرض Skeleton أثناء التحميل
  if (loading) {
    return (
      <CarouselSkeleton
        count={count}
        itemWidth={itemWidth}
        renderSkeleton={() => <CategorySkeleton />}
      />
    );
  }

  // التحقق من وجود تصنيفات
  if (!categories || categories.length === 0) {
    return (
      <section className="section-container">
        <p className="text-center text-text-secondary">
          No categories available.
        </p>
      </section>
    );
  }

  // عرض التصنيفات بعد انتهاء التحميل
  return (
    <CarouselSection
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      itemWidth={itemWidth}
      gap={gap}
    >
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onClick={onCategoryClick}
        />
      ))}
    </CarouselSection>
  );
}

export default CategoryCarousel;