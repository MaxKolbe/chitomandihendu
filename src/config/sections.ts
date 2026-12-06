import type { ComponentType } from "react";
import Welcome from "@/sections/Welcome";
import OurStory from "@/sections/OurStory";
import WeddingProgram from "@/sections/WeddingProgram";
import OrderOfService from "@/sections/OrderOfService";
import Hymns from "@/sections/Hymns";
import WellWishes from "@/sections/WellWishes";
import SupportUs from "@/sections/SupportUs";
import Gallery from "@/sections/Gallery";

export type SiteSection = {
  /** Stable anchor ID, used for deep links such as /#gallery. */
  id: string;
  /** Navigation label and section heading. */
  label: string;
  Component: ComponentType;
};

/** Single source for section order, labels and IDs (setup.md §5). */
export const sections: readonly SiteSection[] = [
  { id: "welcome", label: "Welcome", Component: Welcome },
  { id: "our-story", label: "Our Story", Component: OurStory },
  { id: "wedding-program", label: "Wedding Program", Component: WeddingProgram },
  { id: "order-of-service", label: "Order Of Service", Component: OrderOfService },
  { id: "hymns", label: "Hymns", Component: Hymns },
  { id: "well-wishes", label: "Well wishes", Component: WellWishes },
  { id: "support-us", label: "Support us", Component: SupportUs },
  { id: "gallery", label: "Gallery", Component: Gallery },
];

export const sectionIds: readonly string[] = sections.map((s) => s.id);
