import Skeleton from "../shared/skeleton/Skeleton";

function CategorySkeleton() {
  return (
    <div className="w-full">

      {/* مساحة صورة التصنيف */}
      <Skeleton
        width="100%"
        height="310px"
        rounded="rounded-2xl"
      />

      {/* مساحة اسم التصنيف والوصف */}
      <div className="mt-4 space-y-3">

        {/* اسم التصنيف */}
        <Skeleton
          width="55%"
          height="22px"
          rounded="rounded-md"
        />

        {/* وصف التصنيف */}
        <Skeleton
          width="85%"
          height="14px"
          rounded="rounded-md"
        />

        {/* عدد المنتجات */}
        <Skeleton
          width="40%"
          height="12px"
          rounded="rounded-md"
        />

      </div>
    </div>
  );
}

export default CategorySkeleton;