import ProductSkeleton from "../shared/skeleton/ProductSkeleton";
import Carousel from "../shared/carousel/Carousel";

function ProductTabsSkeleton({ count = 4 }) {
  return (
    <Carousel
      itemWidth={368}
      gap={16}
      showArrows={false}
      className="product-tabs-carousel"
    >
      {Array.from({ length: count }, (_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </Carousel>
  );
}

export default ProductTabsSkeleton;