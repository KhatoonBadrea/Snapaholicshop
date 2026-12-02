import { useState } from "react";

import {
  Music2,
  ArrowUp,
} from "lucide-react";

// أيقونة WhatsApp بصيغة SVG
function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.6 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157m-157 341.6c-32.6 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6m101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.7 3.7-6.5 4.2-12 1.4-32.6-16.3-54-54-75.5-66-9.8-5.7-9.1-5.7 16.3-30.3 2.8-2.8.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.6-10.8-9.3-9.5-12.5-9.5h-10.6c-3.7 0-9.7 1.4-14.8 6.9s-19.4 19-19.4 46.3 19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 13.9 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}
function Footer() {
  // حالة فشل تحميل اللوغو
  const [logoError, setLogoError] = useState(false);

  // روابط المتجر
  const footerGroups = [
    {
      title: "Shop",
      links: [
        { label: "Makeup", href: "#makeup" },
        { label: "Skincare", href: "#skincare" },
        { label: "Haircare", href: "#haircare" },
        { label: "Perfume", href: "#perfume" },
        { label: "Brands", href: "#brands" },
        { label: "Sale", href: "#sale" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Contact us", href: "#contact" },
        { label: "Shipping & delivery", href: "#shipping" },
        { label: "Returns & refunds", href: "#returns" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "About",
      links: [
        { label: "Our story", href: "#about" },
        { label: "Authenticity guarantee", href: "#authenticity" },
        { label: "Privacy policy", href: "#privacy" },
        { label: "Terms of service", href: "#terms" },
      ],
    },
  ];

  // الانتقال إلى أعلى الصفحة
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer className="w-full overflow-hidden bg-[#171717] text-white">
      {/* Container الرئيسي */}
      <div className="section-container pt-12 sm:pt-16">
        {/* ================================= */}
        {/* أعمدة الفوتر */}
        {/* ================================= */}

        <div
          className="
          grid grid-cols-2
          gap-x-6 gap-y-12
          md:grid-cols-4
          md:gap-x-10
          lg:gap-x-16
        "
        >
          {/* ================================= */}
          {/* العمود الأول: هوية المتجر */}
          {/* ================================= */}

          <div className="col-span-2 md:col-span-1">
            {/* مكان صورة اللوغو */}
            <div className="mb-5 flex h-14 w-44 items-center">
              {!logoError ? (
                <img
                  src="/images/logo-white.png"
                  alt="Snapaholic Shop"
                  className="
                    max-h-full max-w-full
                    object-contain object-left
                  "
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span
                  className="w-[5rem] h-[5rem]
                
                "
                >
                  <img src="./favicon.svg" />
                </span>
              )}
            </div>

            <p
              className="
              max-w-xs text-sm
              leading-7 text-white/70
            "
            >
              100% authentic beauty, skincare and fragrance from authorized
              distributors. Delivered across Lebanon.
            </p>

            {/* أيقونات التواصل الاجتماعي */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-white/25
                  text-white transition-all duration-300
                  hover:border-[#FEDB00]
                  hover:bg-[#FEDB00]
                  hover:text-black
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-[#FEDB00]
                "
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" />
                </svg>
              </a>

              <a
                href="#tiktok"
                aria-label="TikTok"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-white/25
                  text-white transition-all duration-300
                  hover:border-[#FEDB00]
                  hover:bg-[#FEDB00]
                  hover:text-black
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-[#FEDB00]
                "
              >
                <Music2 size={19} />
              </a>

              <a
                href="#whatsapp"
                aria-label="WhatsApp"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-white/25
                  text-white transition-all duration-300
                  hover:border-[#FEDB00]
                  hover:bg-[#FEDB00]
                  hover:text-black
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-[#FEDB00]
                "
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>

          {/* ================================= */}
          {/* أعمدة الروابط */}
          {/* ================================= */}

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3
                className="
                mb-5 text-xs font-semibold
                uppercase tracking-[0.16em]
                text-white
              "
              >
                {group.title}
              </h3>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="
                        inline-block text-sm
                        text-white/70
                        transition-colors duration-200
                        hover:text-[#FEDB00]
                        focus-visible:text-[#FEDB00]
                        focus-visible:outline-none
                      "
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ================================= */}
        {/* كلمة SNAPAHOLIC الكبيرة */}
        {/* ================================= */}

        <div
          aria-hidden="true"
          className="
            mt-16 select-none overflow-hidden
            text-center
          "
        >
          <span
            className="
            block whitespace-nowrap
            text-[clamp(3.2rem,12vw,9rem)]
            font-bold leading-[0.9]
            tracking-[-0.06em]
            text-white/[0.06]
          "
          >
            SNAPAHOLIC
          </span>
        </div>

        {/* ================================= */}
        {/* الشريط السفلي */}
        {/* ================================= */}

        <div
          className="
          flex flex-col gap-4
          border-t border-white/15
          py-5
          text-xs text-white/60
          sm:flex-row sm:items-center
          sm:justify-between
        "
        >
          <p>
            © {new Date().getFullYear()} Snapaholic Shop. All rights reserved.
          </p>
        

          <p>
            Delivery in Lebanon <span className="mx-1">·</span>
            Prices in USD ($)
          </p>
         

          {/* زر العودة للأعلى */}
          <button
            type="button"
            onClick={scrollToTop}
            className="
              group flex w-fit items-center gap-2
              text-xs font-medium text-white
              transition-colors duration-200
              hover:text-[#FEDB00]
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#FEDB00]
                pr-20 sm:pr-24
            "
          >
            Back to top
            <span
              className="
              flex h-8 w-8 items-center
              justify-center rounded-full
              border border-white/30
              transition-all duration-300
              group-hover:border-[#FEDB00]
              group-hover:bg-[#FEDB00]
              group-hover:text-black
            
            "
            >
              <ArrowUp size={15} />
            </span>
          </button>
        </div>
      </div>
      </footer>
      <a
        href="#whatsapp"
        aria-label="WhatsApp"
        className="
          fixed bottom-5 right-5 z-50
          flex h-14 w-14 items-center justify-center
          rounded-full bg-[#25D366] text-white shadow-lg
          transition-transform duration-200 hover:scale-110
          focus-visible:outline focus-visible:outline-2
          focus-visible:outline-offset-4 focus-visible:outline-[#25D366]
          sm:bottom-6 sm:right-6
        "
      >
        <WhatsAppIcon size={28} />
      </a>
    </>
  );
}

export default Footer;
