// أزرار التفاعل مع المنتج
function ProductHoverActions({
  onQuickView,
  onAddToBag,
  onWishlist,
  isWishlisted,
}) {
  return (
    <div className="product-hover-actions">

      {/* عرض تفاصيل المنتج */}
      <button
        type="button"
        className="product-action-btn product-action-secondary"
        onClick={onQuickView}
      >
        Quick View
      </button>

      {/* إضافة للسلة */}
      <button
        type="button"
        className="product-action-btn product-action-primary"
        onClick={onAddToBag}
      >
        Add to Bag
      </button>

      {/* المفضلة */}
      <button
        type="button"
        className={`product-action-wishlist${isWishlisted ? " is-active" : ""}`}
        onClick={onWishlist}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={isWishlisted}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={isWishlisted ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />
        </svg>
      </button>

    </div>
  );
}

export default ProductHoverActions;