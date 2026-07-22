import type { SvgIconComponent } from "@mui/icons-material";

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: SvgIconComponent;
  color?: string;
}