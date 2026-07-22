// src/layout/navigation.ts

import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import InsightsIcon from "@mui/icons-material/Insights";
import SettingsIcon from "@mui/icons-material/Settings";

export interface NavigationItem {
  title: string;
  path: string;
  icon: React.ElementType;
  section: "GENERAL" | "MANAGEMENT";
}

export const navigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: DashboardIcon,
    section: "GENERAL",
  },
  {
    title: "Products",
    path: "/products",
    icon: Inventory2Icon,
    section: "MANAGEMENT",
  },
  {
    title: "Orders",
    path: "/orders",
    icon: ShoppingCartIcon,
    section: "MANAGEMENT",
  },
  {
    title: "Customers",
    path: "/customers",
    icon: PeopleAltIcon,
    section: "MANAGEMENT",
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: InsightsIcon,
    section: "GENERAL",
  },
  {
    title: "Settings",
    path: "/settings",
    icon: SettingsIcon,
    section: "GENERAL",
  },
];