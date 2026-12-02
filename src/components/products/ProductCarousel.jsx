import { useEffect, useState } from "react";
import defaultProducts from "../../consts/products";

import CarouselSection from "../shared/carousel/CarouselSection";
import CarouselSkeleton from "../shared/skeleton/CarouselSkeleton";
import ProductSkeleton from "../shared/skeleton/ProductSkeleton";
import ProductCard from "./ProductCard";
import Container from "../Hero/Container";

function ProductCarousel({
  title = "Chosen For You",
  subtitle = "Discover products selected for your beauty routine",
  eyebrow = "",
  count = 5,
  itemWidth = 248,
  gap = 14,
  products = defaultProducts.filter((product) => product.showInChosenForYou),
  onAddToBag,
}) {
  // حالة تحميل المنتجات
  const [loading, setLoading] = useState(true);

  // محاكاة وقت التحميل
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // عرض Skeleton أثناء التحميل
  if (loading) {
    return (
      <CarouselSkeleton
        count={count}
        itemWidth={itemWidth}
        renderSkeleton={() => <ProductSkeleton />}
      />
    );
  }

  // التحقق من وجود منتجات
  if (!products || products.length === 0) {
    return (
      <section className="section-container">
        <Container>
          <p className="text-center">
            No products available.
          </p>
        </Container>
      </section>
    );
  }

  // عرض المنتجات بعد انتهاء التحميل
  return (
    <CarouselSection
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      itemWidth={itemWidth}
      gap={gap}
      seeMoreHref="/shop"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToBag={onAddToBag}
        />
      ))}
    </CarouselSection>
  );
}

export default ProductCarousel;