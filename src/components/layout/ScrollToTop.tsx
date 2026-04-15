import { useEffect } from "react";
import { useLocation } from "react-router";

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // scroll instantly to top on route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // you can change to "smooth"
    });
  }, [pathname]);

  return null;
}
