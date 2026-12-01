function CategoryCard({ category, onClick }) {
  return (
    <button
      type="button"
      id={category.anchorId}
      onClick={() => onClick?.(category)}
      className="category-card-anchor group block w-full text-left"
    >
      {/* حاوية صورة التصنيف */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100">
        {/* صورة التصنيف */}
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* طبقة تدرج لتحسين ظهور النص */}
        <div className="absolute inset-0 bg-gradient-to-t from-black from-20% via-black/70 via-50% to-transparent to-100% opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

        {/* محتوى البطاقة */}
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          {/* <span className="mb-2 block text-xs tracking-wider text-white/80">
            {category.itemCount}
          </span> */}

          <h3 className="font-serif text-2xl  text-white font-medium">{category.name}</h3>

          {/* <p className="mt-1 text-sm text-white/85">{category.description}</p> */}

          {/* رابط بصري يظهر عند Hover */}
          <a className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
            Explore Collection
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>
      </div>
    </button>
  );
}

export default CategoryCard;
