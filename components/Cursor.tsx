"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf: number;
    const animate = () => {
      const { x, y } = pos.current;
      pos.current.rx += (x - pos.current.rx) * 0.12;
      pos.current.ry += (y - pos.current.ry) * 0.12;

      if (cursorRef.current) {
        cursorRef.current.style.left = x - 5 + "px";
        cursorRef.current.style.top = y - 5 + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = pos.current.rx - 18 + "px";
        ringRef.current.style.top = pos.current.ry - 18 + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const addScale = () => {
      cursorRef.current?.style.setProperty("transform", "scale(2.5)");
      ringRef.current?.style.setProperty("opacity", "0.9");
    };
    const removeScale = () => {
      cursorRef.current?.style.setProperty("transform", "scale(1)");
      ringRef.current?.style.setProperty("opacity", "0.4");
    };

    const targets = document.querySelectorAll("a, button");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", addScale);
      el.addEventListener("mouseleave", removeScale);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", addScale);
        el.removeEventListener("mouseleave", removeScale);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{
          position: "fixed",
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: "var(--orange)",
          pointerEvents: "none",
          zIndex: 99999,
          transition: "transform 0.15s ease",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        style={{
          position: "fixed",
          width: 36,
          height: 36,
          border: "1px solid var(--orange)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99998,
          opacity: 0.4,
        }}
      />
    </>
  );
}
