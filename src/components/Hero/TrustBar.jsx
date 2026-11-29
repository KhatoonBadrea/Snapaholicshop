import Container from "./Container";

/**
 * TrustBar — شريط الثقة
 *
 * Miller ............ 4 عناصر فقط
 * Proximity ......... الأيقونة والعنوان والوصف مجموعة واحدة في كل عنصر
 * Cognitive Load .... أيقونة بسيطة + سطرين، لا وصف طويل
 * Law of Similarity . العناصر الأربعة بنفس الشكل بالضبط
 * Aesthetic-Usability خلفية كريمية خفيفة وحدود رفيعة تفصله عن الـ Hero
 */
const items = [
  { icon: "shield", title: "100% authentic", text: "Guaranteed genuine" },
  { icon: "truck", title: "Fast delivery", text: "2–5 days, $5 flat" },
  { icon: "cash", title: "Cash on delivery", text: "Pay when it arrives" },
  { icon: "chat", title: "Beauty support", text: "We're here to help" },
];

function TrustIcon({ name }) {
  const paths = {
    shield: (
      <>
        <path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.2 7.5 9.5 4.4-1.3 7.5-5.1 7.5-9.5V6L12 3Z" />
        <path d="m8.8 12 2.4 2.4 4-4.4" />
      </>
    ),
    truck: (
      <>
        <path d="M2 5h12v12H2zM14 9h4l4 4v4h-8z" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
      </>
    ),
    cash: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M6 9.5v.01M18 14.5v.01" />
      </>
    ),
    chat: (
      <>
        <path d="M4 5h16v11H9l-5 4V5Z" />
        <path d="M8.5 10h7" />
      </>
    ),
  };

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function TrustBar() {
  return (
    <section
      aria-label="Why shop with Snapaholic"
      className="border-y border-border bg-background-cream"
    >
      <Container
        as="ul"
        className="grid grid-cols-2 gap-x-4 gap-y-5 py-5 lg:grid-cols-4 lg:gap-x-8 lg:py-6"
      >
        {items.map((item) => (
          <li
            key={item.title}
            className="flex min-w-0 items-center gap-3 "
            // data-aos="fade-up"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-light   text-text-primary hover:bg-brand-dark/50">
              <TrustIcon name={item.icon} />
            </span>
            <span className="min-w-0 spacing-3">
              <span className="block text-[13px] font-semibold leading-tight text-text-primary sm:text-sm">
                {item.title}
              </span>
              <span className="block font-weight-normal text-xs mt-1 leading-snug text-text-secondary ">
                {item.text}
              </span>
            </span>
          </li>
        ))}
      </Container>
    </section>
  );
}
