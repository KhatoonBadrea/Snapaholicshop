import Carousel from "./Carousel";
import Container from "../../Hero/Container";

function CarouselSection({
  eyebrow,
  title,
  subtitle,
  itemWidth = 248,
  gap = 14,
  seeMoreHref,
  children,
}) {
  return (
    <section className="section-container">
      <Container>
        <header className="section-header carousel-section-header">
          <div className="section-heading">
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            {title && <h2 className="section-title  mb-[1rem]">{title}</h2>}
            {subtitle && <p className="section-description">{subtitle}</p>}
          </div>
          {seeMoreHref && (
            <a className="carousel-see-more" href={seeMoreHref}>
              See More
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          )}
        </header>

        <Carousel itemWidth={itemWidth} gap={gap}>
          {children}
        </Carousel>
      </Container>
    </section>
  );
}

export default CarouselSection;
