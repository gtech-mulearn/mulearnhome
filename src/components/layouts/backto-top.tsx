"use client";

import { MoveUp } from "lucide-react";
import { useEffect, useState } from "react";
import { MuLink } from "./mu-link";

export function BackToTop() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!showButton) return null;
  return (
    <MuLink
      className="p-2.5 flex justify-center bg-brand-blue rounded-[140px] fixed bottom-3 right-6 md:bottom-20 md:right-10  cursor-pointer"
      href="#top"
      aria-label="Back to top"
    >
      <MoveUp className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground" />
    </MuLink>
  );
}
