// The icon a dictionary names (IconKey) → a Lucide line icon. Dictionaries stay free of UI code.

import {
  BoxIcon,
  DropletIcon,
  FileTextIcon,
  LampCeilingIcon,
  LayoutPanelTopIcon,
  PlugIcon,
  RouteIcon,
  SheetIcon,
  type LucideIcon,
  BrickWallIcon,
} from "lucide-react";
import type { IconKey } from "@/content";

export const ICONS: Record<IconKey, LucideIcon> = {
  plan: LayoutPanelTopIcon,
  model: BoxIcon,
  socket: PlugIcon,
  bulb: LampCeilingIcon,
  route: RouteIcon,
  drop: DropletIcon,
  wall: BrickWallIcon,
  sheet: SheetIcon,
  file: FileTextIcon,
};
