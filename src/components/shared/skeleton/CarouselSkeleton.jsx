import Skeleton from "./Skeleton";
import ProductSkeleton from "./ProductSkeleton";

// Skeleton عام للكاروسيلات
function CarouselSkeleton({
  count = 5,
  itemWidth = 248,
  renderSkeleton,
  showTitle = true,
}) {
  return (
    <section className="section-container">

      {/* هيكل العنوان */}
      {showTitle && (
        <div className="mb-6 flex flex-col gap-3">

          <Skeleton
            width="180px"
            height="28px"
          />

          <Skeleton
            width="250px"
            height="16px"
          />

        </div>
      )}

      {/* العناصر الوهمية */}
      <div className="flex gap-3.5 overflow-hidden pb-4">

        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="shrink-0"
            style={{
              width: `${itemWidth}px`,
            }}
          >
            {renderSkeleton
              ? renderSkeleton()
              : <ProductSkeleton />
            }
          </div>
        ))}

      </div>

    </section>
  );
}

export default CarouselSkeleton;