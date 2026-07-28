import { useEffect, useState } from "react";

type ScrollDirection = "down" | "up";

export function useScrollDirection() {
  const [direction, setDirection] = useState<ScrollDirection>("up");

  useEffect(() => {
    let previousY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (Math.abs(currentY - previousY) < 8) {
        return;
      }

      setDirection(currentY > previousY ? "down" : "up");
      previousY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return direction;
}
