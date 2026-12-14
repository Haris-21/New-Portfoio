"use client";

import { useEffect, useState } from "react";

/** Tracks normalized mouse position (-0.5 to 0.5 on each axis) within the viewport. */
export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0, clientX: 0, clientY: 0 });

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      setPosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
        clientX: e.clientX,
        clientY: e.clientY,
      });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}
