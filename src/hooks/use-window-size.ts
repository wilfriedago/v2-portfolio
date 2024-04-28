import { useLayoutEffect, useState } from "react";

interface Size {
  width?: number;
  height?: number;
}

export const useWindowSize = () => {
  const [size, setSize] = useState<Size>({});

  useLayoutEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return size;
};
