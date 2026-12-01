import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Header from "./components/Header/Header";
import Home from "./components/Hero/Home";
import ProductCarousel from "./components/products/ProductCarousel";
import CategoryCarousel from "./components/categories/CategoryCarousel";
import ProductTabs from "./components/products/ProductTabs";
import BrandsSection from "./components/brands/BrandsSection";
const App = () => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 100,
      delay: 0,
    });
  }, []);
  return (
    <>
      <LoadingScreen />
      <Header cartCount={cartCount} />

      <main>
        <Home />
        <ProductCarousel
          onAddToBag={() => setCartCount((count) => count + 1)}
        />
        <CategoryCarousel />
        <ProductTabs />
              <BrandsSection />
      </main>
    </>
  );
};

export default App;
