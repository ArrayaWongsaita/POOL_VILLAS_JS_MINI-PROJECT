"use client";

import React, { useState, useEffect } from "react";
import HeaderLogo from "./HeaderLogo";
import HeaderNav from "./HeaderNav";
import HeaderActions from "./HeaderActions";
import { cn } from "@/shared/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        " fixed z-50 top-0 h-16 left-0 w-screen p-4 flex justify-between items-center transition-colors duration-300",
        isScrolled
          ? "bg-white shadow-md text-foreground"
          : "bg-transparent text-white"
      )}
    >
      <HeaderLogo />
      <HeaderNav />
      <HeaderActions isScrolled={isScrolled} />
    </header>
  );
}
