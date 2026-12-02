import products from "./products";

// تحديد المنتجات التي ستظهر ضمن كل تبويب
export const productTabs = [
  {
    id: "best-sellers",
    label: "Best Sellers",
    eyebrow: "CUSTOMER FAVORITES",
    description: "Discover the beauty essentials everyone loves.",
    background: "bg-[#fff]",
    products: products.filter((product) => product.badges?.includes("Best")),
  },
  {
    id: "new-arrivals",
    label: "New Arrivals",
    eyebrow: "JUST LANDED",
    description: "Meet the latest additions to your beauty routine.",
    background: "bg-[#fbf1c3]",
    products: products.filter((product) => product.badges?.includes("New")),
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
