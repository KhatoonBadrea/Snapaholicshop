import { useEffect, useState } from "react";
import "./LoadingScreen.css";

const LOGO = "/snapaholic-loader-mark.png";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setLoading(false);

    if (document.readyState === "complete") {
      setLoading(false);
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="snap-loading" role="status" aria-label="Loading">
      <div className="sl">
        <div className="sl__mark">
          <img className="sl__ghost" src={LOGO} alt="" />
          <img className="sl__live" src={LOGO} alt="" />
        </div>

        <div className="sl__dots">
          <i></i><i></i><i></i>
        </div>
      </div>
    </div>
  );
}