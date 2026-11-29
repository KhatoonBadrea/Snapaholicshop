import Skeleton from "./Skeleton";

// هيكل بطاقة المنتج أثناء التحميل
function ProductSkeleton() {
  return (
    <div className="product-skeleton-card">

      {/* صورة المنتج */}
      <Skeleton
        height="220px"
        rounded="rounded-md"
      />

      {/* معلومات المنتج */}
      <div className="product-skeleton-info">

        {/* اسم البراند */}
        <Skeleton width="65%" height="15px" />

        {/* اسم المنتج */}
        <Skeleton width="100%" height="14px" />
        <Skeleton width="80%" height="14px" />

        {/* السعر */}
        <Skeleton width="35%" height="20px" />

        {/* التقييم */}
        <Skeleton width="55%" height="17px" />

      </div>

    </div>
  );
}

export default ProductSkeleton;