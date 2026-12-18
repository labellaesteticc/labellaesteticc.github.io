import { business } from "../data/business";
import { gallery } from "../data/gallery";
import { sectionIds } from "../data/sections";
import { getFeaturedCategories } from "../data/services";
import type { NavItem } from "../data/types";

export function getNavigation(): NavItem[] {
  const items: NavItem[] = getFeaturedCategories().map((category) => ({
    href: `#${category.id}`,
    label: category.navLabel ?? category.title,
  }));

  if (gallery.some((photo) => photo.src.startsWith("/images/gallery/") && photo.alt.trim().length > 0)) {
    items.push({ href: `#${sectionIds.gallery}`, label: "Galeria" });
  }

  items.push(
    { href: `#${sectionIds.services}`, label: "Serviços" },
    { href: `#${sectionIds.about}`, label: "Sobre" },
  );

  if (business.homeCare.enabled) {
    items.push({ href: `#${sectionIds.homeCare}`, label: "Domicílio" });
  }

  items.push({ href: `#${sectionIds.location}`, label: "Localização" });

  return items;
}

export function withBase(hashHref: string, base: string): string {
  const hash = hashHref.replace(/^#/, "");
  return `${base}#${hash}`;
}
