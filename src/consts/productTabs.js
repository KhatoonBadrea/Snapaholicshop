import products from "./products";

// تحديد المنتجات التي ستظهر ضمن كل تبويب
export const productTabs = [
  {
    id: "best-sellers",
    label: "Best Sellers",
    eyebrow: "CUSTOMER FAVORITES",
    description: "Discover the beauty essentials everyone loves.",
    background: "bg-[#fbf1c3]",
    products: products.filter((product) => [1, 4, 5, 8].includes(product.id)),
  },
  {
    id: "new-arrivals",
    label: "New Arrivals",
    eyebrow: "JUST LANDED",
    description: "Meet the latest additions to your beauty routine.",
    background: "bg-[#F3F4F6]",
    products: products.filter((product) => [2, 3, 6, 7].includes(product.id)),
  },
  {
    id: "on-sale",
    label: "On Sale",
    eyebrow: "SPECIAL OFFERS",
    description: "Shop products currently marked down.",
    background: "bg-[#f8dfe1]",
    products: products.filter((product) => product.badges?.includes("Sale")),
  },
];
