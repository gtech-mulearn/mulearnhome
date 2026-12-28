import type { LucideIcon } from "lucide-react";
import { TabsTrigger } from "@/components/ui/tabs";

interface TabButtonProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export function TabButton({ icon: Icon, label, value }: TabButtonProps) {
  return (
    <TabsTrigger value={value}>
      <Icon />
      {label}
    </TabsTrigger>
  );
}
