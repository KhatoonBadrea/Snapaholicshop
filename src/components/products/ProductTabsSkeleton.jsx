import ProductSkeleton from "../shared/skeleton/ProductSkeleton";

function ProductTabsSkeleton({ count = 4 }) {
  return (
    <div
      className="
        grid grid-flow-col auto-cols-[78%]
        gap-4 overflow-x-auto pb-3
        snap-x snap-mandatory
        md:grid-flow-row md:auto-cols-auto
        md:grid-cols-4 md:overflow-visible
      "
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="min-w-0 snap-start"
        >
          {/* إعادة استخدام Skeleton بطاقة المنتج */}
          <ProductSkeleton />
        </div>
      ))}
    </div>
  );
}

export default ProductTabsSkeleton;