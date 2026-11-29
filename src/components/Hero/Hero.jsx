import Container from "./Container";
import heroDesktop from "../../assets/hero.png";
import heroMobile from "../../assets/hero-mobile.png";

/**
 * Hero — القسم الترحيبي
 *
 * Hick's Law ........ زرّان فقط: إجراء رئيسي (أصفر) وثانوي (إطار)
 * Von Restorff ...... الأصفر محجوز لزر Shop now فقط
 * Cognitive Load .... عنوان + جملة + زرّان، والصورة فيها 4 منتجات فقط
 * Fitts ............. الأزرار min-height 48px (من .btn في index.css)
 * Aesthetic-Usability خط العناوين Cormorant، مساحة فارغة واسعة، صورة بدون ازدحام
 * Jakob ............. نص ودعوة للإجراء يسار، والمنتجات يمين (نمط متاجر التجميل)
 *
 * السلوك حسب الشاشة:
 *  - lg وطالع : الصورة خلفية كاملة العرض، والنص فوقها بدون خلفية
 *  - أصغر     : النص فوق، والصورة تحته مقصوصة بحيث المنتجات بالوسط
 */
export default function Hero({
  imageDesktop = heroDesktop,
  imageMobile = heroMobile,
  imageAlt = "Selection of authentic beauty and skincare products",
}) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex flex-col bg-background lg:block lg:h-[clamp(520px,45vw,720px)]"
    >
      {/* Text */}
      <Container className="relative z-10 py-8 lg:flex lg:h-full lg:items-center lg:py-0">
        <div className="max-w-xl lg:max-w-[460px]">
          <h1
            id="hero-title"
            data-aos="fade-right"
            className="text-balance italic font-english-heading text-h1 font-weight-extrabold "
          >
            YOUR <span className="text-brand-primary">BEAUTY</span> OBSESSION{" "}
            <span className="text-brand-primary">STARTS </span> HERE{" "}
          </h1>

          <p
            data-aos="fade-right"
            className="mt-5 max-w-[46ch] font-english color-text-secondary text-h4"
          >
            All your beauty favorites, from head to toe, in one place.{" "}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/shop"
              data-aos="fade-up"
              className="shop-now-btn  hover:brightness-125"
            >
              <span className="shop-btn-text">SHOP NOW</span>

              <span className="shop-btn-icon">
                <img src="/snapaholic-hand-click.svg" alt="" />
              </span>

              <span className="shop-btn-ripple"></span>
              <span className="shop-btn-speed"></span>
            </a>
            <a href="#brands" className="btn browse-brands-btn">
              Browse brands
            </a>
          </div>
        </div>
      </Container>

      {/* Visual */}
      <div className="relative lg:absolute lg:inset-0">
        <picture>
          <source media="(min-width: 1024px)" srcSet={imageDesktop} />
          <img
            src={imageMobile}
            alt={imageAlt}
            width="706"
            height="628"
            fetchPriority="high"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
            className="block h-auto w-full lg:h-full lg:object-cover lg:object-right"
          />
        </picture>

        {/* تدرّج يدمج أعلى الصورة مع خلفية الموقع على الموبايل فقط */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background to-transparent lg:hidden"
        /> */}
      </div>
    </section>
  );
}
