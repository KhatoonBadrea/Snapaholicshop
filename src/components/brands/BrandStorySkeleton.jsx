// src/components/brands/BrandStorySkeleton.jsx

import Skeleton from "../shared/skeleton/Skeleton";

function BrandStorySkeleton({ count = 5 }) {
  return (
    <div className="flex items-start justify-center gap-6 sm:gap-10">

      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col items-center gap-3"
        >
          {/* Skeleton دائري مكان شعار البراند */}
          <Skeleton
            width="76px"
            height="76px"
            rounded="rounded-full"
          />

          {/* Skeleton لاسم البراند */}
          <Skeleton
            width="58px"
            height="11px"
            rounded="rounded-md"
          />
        </div>
      ))}

    </div>
  );
}

export default BrandStorySkeleton;