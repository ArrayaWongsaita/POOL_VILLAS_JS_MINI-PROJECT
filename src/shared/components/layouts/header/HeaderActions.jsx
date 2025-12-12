import HeaderActionItem from "./HeaderActionItem";
import { ACTION_LIST } from "@/shared/constants/action-list.constant";
import { cn } from "@/shared/lib/utils";
import AgentLoginButton from "../../buttons/AgentLoginButton";
import NavItem from "./NavItem";

export default function HeaderActions({ isScrolled }) {
  return (
    <nav
      className={cn(
        "flex  justify-center items-center gap-8",
        isScrolled ? "text-foreground" : "text-white"
      )}
    >
      {ACTION_LIST.map((item) => (
        <NavItem key={item.title} href={item.href}>
          {item.title}
        </NavItem>
      ))}
      <AgentLoginButton />
    </nav>
  );
}
