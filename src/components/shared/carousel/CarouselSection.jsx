import Carousel from "./Carousel";
import Container from "../../Hero/Container";

function CarouselSection({
  eyebrow,
  title,
  subtitle,
  itemWidth = 248,
  gap = 14,
  children,
}) {
  return (
    <section className="section-container">
      <Container>
        <header className="section-header">
          <div className="section-heading">
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-description">{subtitle}</p>}
          </div>
        </header>

        <Carousel itemWidth={itemWidth} gap={gap}>
          {children}
        </Carousel>
      </Container>
    </section>
  );
}

export default CarouselSection;
