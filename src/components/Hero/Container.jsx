/*
  نفس عرض ومحاذاة .header-main في Header.css
  (1450px، وهوامش 26 / 36 / 60px حسب حجم الشاشة)
  حتى تصطف كل الأقسام عمودياً مع الهيدر.
*/
export default function Container({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag
      className={`mx-auto w-[min(100%_-_18px,1450px)] min-[381px]:w-[min(100%_-_26px,1450px)] min-[651px]:w-[min(100%_-_36px,1450px)] min-[901px]:w-[min(100%_-_60px,1450px)] ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
