import makeup from "../assets/categories/lipstick.png";
import skincare from "../assets/categories/vaseline.png";
import haircare from "../assets/categories/shampoo.webp";
import perfume from "../assets/categories/perf.webp";
import BathBody from "../assets/categories/body.webp";
import BeautyTools from "../assets/categories/Beauty Tools.webp";

// بيانات التصنيفات
const categories = [
  {
    id: 1,
    anchorId: "makeup",
    name: "Makeup",
    description: "Everything for your perfect look",
    image: makeup,
    itemCount: "120+ Products",
  },
  {
    id: 2,
    anchorId: "skincare",
    name: "Skincare",
    description: "Care that makes you glow",
    image: skincare,
    itemCount: "85+ Products",
  },
  {
    id: 3,
    anchorId: "haircare",
    name: "Haircare",
    description: "Love your hair every day",
    image: haircare,
    itemCount: "60+ Products",
  },
  {
    id: 4,
    anchorId: "perfume",
    name: "Fragrance",
    description: "Find your signature scent",
    image: perfume,
    itemCount: "45+ Products",
  },
  {
    id: 5,
    name: "Bath & Body",
    description: "A little care for yourself",
    image: BathBody,
    itemCount: "",
  },
  {
    id: 6,
    name: "Beauty Tools",
    description: "Tools for your beauty routine",
    image: BeautyTools,
    itemCount: "30+ Products",
  },
];

export default categories;
