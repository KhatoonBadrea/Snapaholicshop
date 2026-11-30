import { useState } from "react";
import ProductHoverActions from "../shared/ProductHoverActions";

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// بطاقة المنتج
function ProductCard({ product, onAddToBag }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const productHref = `/products/${product.id}/${product.slug || slugify(product.name)}`;

  // إضافة للسلة
  const handleAddToBag = () => {
    console.log("Add to Bag:", product.name);
    onAddToBag?.();
  };

  // إضافة للمفضلة
  const handleWishlist = () => {
    console.log("Wishlist:", product.name);
    setIsWishlisted((current) => !current);
  };

  return (
    <article className="product-card group">
      <a
        href={productHref}
        className="product-card-hit-link"
        aria-label={`View ${product.brand} ${product.name}`}
      />

      {/* مساحة الصورة */}
      <div className="product-image-wrapper">

        {/* شارات المنتج */}
        <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">

          {product.badges?.map((badge) => (
            <span
              key={badge}
              className={`product-badge${badge === "Sale" ? " product-badge-sale" : ""}`}
            >
              {badge}
            </span>
          ))}

        </div>

        {/* صورة المنتج */}
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          className="product-image group-hover:scale-[1.07]"
        />

        {/* أزرار الهوفر */}
        <ProductHoverActions
          onAddToBag={handleAddToBag}
          onWishlist={handleWishlist}
          isWishlisted={isWishlisted}
        />

      </div>

      {/* معلومات المنتج */}
      <div className="product-info">

        <h3 className="product-brand">
          {product.brand}
        </h3>

        <p className="product-name">
          {product.name}
        </p>

        {/* الأسعار */}
        <div className="mt-2 flex flex-wrap items-center gap-2">

          <span className={`product-price ${product.oldPrice ? "product-price-sale" : ""}`}>
            {product.price}
          </span>

          {product.oldPrice && (
            <span className="product-old-price">
              {product.oldPrice}
            </span>
          )}

        </div>

        {/* التقييم */}
        <div className="product-rating">

          <span className="product-rating-stars">
            {"★".repeat(Math.floor(product.rating))}
            {product.rating % 1 !== 0 ? "◐" : ""}
            {"☆".repeat(5 - Math.ceil(product.rating))}
          </span>

          <span className="product-rating-count">
            {product.reviews}
          </span>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;