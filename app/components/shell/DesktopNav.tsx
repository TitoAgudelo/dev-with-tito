import type { NavigationItem } from "../../../content/site";
import NavLinks from "./NavLinks";

interface DesktopNavProps {
  readonly items: readonly NavigationItem[];
  readonly label: string;
}

export default function DesktopNav({ items, label }: DesktopNavProps) {
  return (
    <nav className="desktop-nav" aria-label={label}>
      <NavLinks items={items} presentation="desktop" />
    </nav>
  );
}
