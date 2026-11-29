import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Header from "./components/Header/Header";
import Home from "./components/Hero/Home";
const App = () => {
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
      <Header cartCount={0} />

      <main>
        <Home />
      </main>
    </>
  );
};

export default App;
