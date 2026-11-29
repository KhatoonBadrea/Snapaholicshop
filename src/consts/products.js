import blusher from "../assets/M_img/blusher.png";
import conseler from "../assets/M_img/conseler.png";
import eyeShadow from "../assets/M_img/eyeShadow.png";
import GarnierSkincare from "../assets/M_img/GarnierSkincare.png";
import Height from "../assets/M_img/Height.png";
import Maskara from "../assets/M_img/Maskara.png";
import NarsBowder from "../assets/M_img/NarsBowder.png";
import sheglamBlush from "../assets/M_img/sheglamBlush.png";

const products = [
  {
    id: 1,
    brand: "Huda Beauty",
    name: "Matte Blush Quad – Face Palette",
    image: blusher,
    price: "$23.00",
    oldPrice: null,
    rating: 4.8,
    reviews: "2.4K",
    badges: [],
  },
  {
    id: 2,
    brand: "Huda Beauty",
    name: "FauxFilter Concealer",
    image: conseler,
    price: "$24.00",
    oldPrice: null,
    rating: 4.9,
    reviews: "1.8K",
    badges: [],
  },
  {
    id: 3,
    brand: "Huda Beauty",
    name: "Icy Nude Eyeshadow Palette",
    image: eyeShadow,
    price: "$42.00",
    oldPrice: "$52.00",
    rating: 4.7,
    reviews: "893",
    badges: ["Sale"],
  },
  {
    id: 4,
    brand: "Garnier",
    name: "Micellar Cleansing Water (Pink)",
    image: GarnierSkincare,
    price: "$21.00",
    oldPrice: null,
    rating: 4.8,
    reviews: "3.1K",
    badges: [],
  },
  {
    id: 5,
    brand: "Huda Beauty",
    name: "Easy Bake Pressed Powder",
    image: Height,
    price: "$12.00",
    oldPrice: null,
    rating: 4.6,
    reviews: "5.2K",
    badges: [],
  },
  {
    id: 6,
    brand: "Huda Beauty",
    name: "Legit Lashes Double-Ended Mascara",
    image: Maskara,
    price: "$150.00",
    oldPrice: null,
    rating: 4.9,
    reviews: "2.4K",
    badges: [],
  },
  {
    id: 7,
    brand: "NARS",
    name: "Light Reflecting Loose Setting Powder",
    image: NarsBowder,
    price: "$35.00",
    oldPrice: "$45.00",
    rating: 4.5,
    reviews: "450",
    badges: ["Sale"],
  },
  {
    id: 8,
    brand: "SHEGLAM",
    name: "Complexion Pro Long-Lasting Foundation",
    image: sheglamBlush,
    price: "$49.00",
    oldPrice: null,
    rating: 4.7,
    reviews: "1K",
    badges: [],
  },
];

export default products;
