// src/layout/navigation.ts

import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import InsightsIcon from "@mui/icons-material/Insights";
import SettingsIcon from "@mui/icons-material/Settings";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

export interface NavigationItem {
  title: string;
  path: string;
  icon: React.ElementType;
  section: "GENERAL" | "MANAGEMENT";
  color: string
}

export const navigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: DashboardIcon,
    section: "GENERAL",
    color: "primary.main",
  },
  {
    title: "Products",
    path: "/products",
    icon: Inventory2Icon,
    section: "MANAGEMENT",
    color: "secondary.main",
  },
  {
    title: "Orders",
    path: "/orders",
    icon: ShoppingCartIcon,
    section: "MANAGEMENT",
    color: "warning.main",
  },
  {
    title: "Customers",
    path: "/customers",
    icon: PeopleAltIcon,
    section: "MANAGEMENT",
     color: "success.main",
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: InsightsIcon,
    section: "GENERAL",
    color: "info.main",
  },
  {
    title: "Settings",
    path: "/settings",
    icon: SettingsIcon,
    section: "GENERAL",
    color: "text.secondary",
  },
  {
    title: "About",
    path: "/about",
    icon: InfoOutlinedIcon,
    section: "GENERAL",
    color: "info.main",
  },
];
