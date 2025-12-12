import Link from "next/link";
import { Button } from "../../ui/button";
import NavItem from "./NavItem";

export default function HeaderActionItem({ type, title, href }) {
  if (type === "Button") {
    return (
      <Button className="font-semibold px-4 py-2" asChild>
        <Link href={href}>{title}</Link>
      </Button>
    );
  }
  return <NavItem href={href}>{title}</NavItem>;
}
