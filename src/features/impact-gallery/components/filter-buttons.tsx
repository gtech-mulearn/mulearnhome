import {
  Award,
  Briefcase,
  Calendar,
  LayoutGrid,
  type LucideIcon,
  Trophy,
  Users,
} from "lucide-react";
import { FilterPills } from "@/components/sections";
import { galleryCategories } from "../data/impact-gallery.data";

interface FilterButtonsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const categoryIcons: Record<string, LucideIcon> = {
  all: LayoutGrid,
  events: Calendar,
  students: Award,
  companies: Briefcase,
  mentors: Users,
  "impact-stories": Trophy,
};

const options = galleryCategories
  .filter((category) => category.count > 0)
  .map(({ id, label }) => ({ value: id, label, icon: categoryIcons[id] }));

export function FilterButtons({ activeFilter, onFilterChange }: FilterButtonsProps) {
  return (
    <FilterPills
      label="Filter stories"
      options={options}
      value={activeFilter}
      onChange={onFilterChange}
    />
  );
}
