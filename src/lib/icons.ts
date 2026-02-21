import {
  Brain,
  TrendingUp,
  Users,
  Blocks,
  Car,
  Tv,
  Trophy,
  Swords,
  MessageSquare,
  Music,
  Gamepad2,
  Utensils,
  Plane,
  Book,
  Dumbbell,
  Camera,
  Palette,
  Code,
  Heart,
  Star,
} from "lucide-react";

export const ICON_MAP: Record<string, React.ElementType> = {
  Brain,
  TrendingUp,
  Users,
  Blocks,
  Car,
  Tv,
  Trophy,
  Swords,
  MessageSquare,
  Music,
  Gamepad2,
  Utensils,
  Plane,
  Book,
  Dumbbell,
  Camera,
  Palette,
  Code,
  Heart,
  Star,
};

export const ALLOWED_ICON_NAMES = Object.keys(ICON_MAP);

export const DEFAULT_ICON = "MessageSquare";
