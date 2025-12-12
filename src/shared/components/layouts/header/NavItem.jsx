"use client";

import { cn } from "@/shared/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function NavItem({ children, className, href, ...props }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      className={cn(
        "font-semibold text-shadow-2xs  hover:scale-110 transition-all underline-offset-4 decoration-2 ",
        {
          underline: isActive,
        },
        className
      )}
      href={href}
      {...props}
    >
      {children}
    </Link>
  );
}
