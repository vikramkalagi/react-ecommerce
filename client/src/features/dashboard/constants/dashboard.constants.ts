import {
  AttachMoney,
  Inventory2,
  People,
  ShoppingCart,
} from "@mui/icons-material";

export const DASHBOARD_STATS = [
  {
    id: "revenue",
    title: "Revenue",
    value: "₹52,430",
    subtitle: "+18% this month",
    icon: AttachMoney,
    color: "success.main",
  },
  {
    id: "orders",
    title: "Orders",
    value: "1,245",
    subtitle: "+8% this month",
    icon: ShoppingCart,
    color: "primary.main",
  },
  {
    id: "customers",
    title: "Customers",
    value: "2,532",
    subtitle: "+15% this month",
    icon: People,
    color: "warning.main",
  },
  {
    id: "products",
    title: "Products",
    value: "345",
    subtitle: "12 Low Stock",
    icon: Inventory2,
    color: "secondary.main",
  },
];