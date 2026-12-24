"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

const TILT = 9; // degrees at the card's edge

// A card that leans towards the mouse in 3D, with a soft light following it across the surface. It writes
// straight to the elements, so moving the mouse re-renders nothing. Touch screens keep it flat.
export default function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const card = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLSpanElement>(null);

  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !card.current || !light.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The outer box stays flat, so its edges don't move away from the mouse
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.current.style.transform = `perspective(900px) rotateX(${(-y * 2 * TILT).toFixed(2)}deg) rotateY(${(x * 2 * TILT).toFixed(2)}deg) scale(1.03)`;
    light.current.style.transform = `translate(${(x * 100).toFixed(1)}%, ${(y * 100).toFixed(1)}%)`;
    light.current.style.opacity = "1";
  };
  const rest = () => {
    if (card.current) card.current.style.transform = "";
    if (light.current) light.current.style.opacity = "0";
  };

  return (
    <div onPointerMove={lean} onPointerLeave={rest} className="hover:relative hover:z-10">
      <div ref={card} className={`relative overflow-hidden transition-transform duration-200 ease-out ${className}`}>
        {children}
        <span
          ref={light}
          aria-hidden
          className="pointer-events-none absolute -inset-1/4 bg-[radial-gradient(closest-side,rgb(255_255_255/0.38),transparent)] opacity-0 transition-opacity duration-300"
        />
      </div>
    </div>
  );
}
