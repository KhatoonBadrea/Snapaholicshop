import { ArrowRight } from "lucide-react";

function ViewAllBrandsButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="View all brands"
      className="brand-item group flex flex-col items-center gap-3"
    >
      {/* الدائرة الصفراء */}
      <span
        className="
          brand-logo view-all-brands-circle
          relative flex h-[76px] w-[76px]
          items-center justify-center
          sm:h-[90px] sm:w-[90px]
        "
      >
        {/* السهم الأسود */}
        <ArrowRight
          size={30}
          strokeWidth={2}
          className="view-all-brands-arrow"
        />
      </span>

      {/* النص أسفل الدائرة */}
      <span className="text-lg font-medium text-neutral-700">VIEW ALL</span>
    </button>
  );
}

export default ViewAllBrandsButton;
