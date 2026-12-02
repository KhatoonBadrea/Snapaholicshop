import { useRef, useState } from "react";

// كاروسيل عام يمكن استخدامه مع أي نوع من المحتوى
function Carousel({
  children,
  itemWidth = 248,
  gap = 14,
  showArrows = true,
  className = "",
}) {
  // مرجع لحاوية العناصر
  const carouselRef = useRef(null);
  const dragRef = useRef(null);
  const draggedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (event) => {
    const carousel = carouselRef.current;
    const target = event.target;

    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      target.closest("button, input, select, textarea") ||
      !carousel ||
      carousel.scrollWidth <= carousel.clientWidth
    ) {
      return;
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: carousel.scrollLeft,
      moved: false,
    };
    carousel.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const carousel = carouselRef.current;

    if (!drag || drag.pointerId !== event.pointerId || !carousel) return;

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) {
      drag.moved = true;
      setIsDragging(true);
    }
    if (drag.moved) {
      event.preventDefault();
      carousel.scrollLeft = drag.startScrollLeft - distance;
    }
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    draggedRef.current = drag.moved;
    dragRef.current = null;
    setIsDragging(false);
  };

  const handlePointerCancel = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);
  };

  // تحريك الكاروسيل
  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    carousel.scrollBy({
      left: direction * (itemWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className={`carousel-container ${className}`}>
      {showArrows && (
        <>
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            className="carousel-arrow carousel-arrow-previous"
            aria-label="Previous items"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m14 7-5 5 5 5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            className="carousel-arrow carousel-arrow-next"
            aria-label="Next items"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m10 7 5 5-5 5" />
            </svg>
          </button>
        </>
      )}
      <div
        ref={carouselRef}
        className={`carousel-track px-0.5 pb-4${isDragging ? " is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (!draggedRef.current) return;
          event.preventDefault();
          event.stopPropagation();
          draggedRef.current = false;
        }}
        style={{
          "--carousel-gap": `${gap}px`,
          "--carousel-item-width": `${itemWidth}px`,
        }}
      >
        {Array.isArray(children)
          ? children.map((child, index) => (
              <div className="carousel-item" key={child?.key ?? index}>
                {child}
              </div>
            ))
          : (
              <div className="carousel-item">
                {children}
              </div>
            )}
      </div>

    </div>
  );
}

export default Carousel;