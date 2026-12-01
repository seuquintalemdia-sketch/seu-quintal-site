"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Mostra com suavidade os elementos `.revela` quando entram na tela (a cada troca de página). */
export function Revelador() {
  const caminho = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".revela:not(.visivel)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visivel"));
      return;
    }
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            obs.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [caminho]);
  return null;
}
