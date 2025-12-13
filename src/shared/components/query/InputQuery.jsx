"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Input } from "../ui/input";
import { Search } from "lucide-react";

export default function InputQuery({
  queryKey = "search",
  placeholder = "ค้นหา...",
  debounceDelay = 500,
  icon = <Search size={14} />,
  ...props
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialValue = searchParams.get(queryKey) || "";

  const debouncedSearchValue = useDebouncedCallback((value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(queryKey, value);
    } else {
      params.delete(queryKey);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, debounceDelay);

  return (
    <Input
      type="text"
      icon={icon}
      placeholder={placeholder}
      defaultValue={initialValue}
      onChange={(e) => debouncedSearchValue(e.target.value)}
      {...props}
    />
  );
}
