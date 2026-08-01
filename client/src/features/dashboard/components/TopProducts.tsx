import {
  Avatar,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";

import AppCard from "@/components/ui/AppCard";

import { topProducts } from "../constants/dashboard.constants";

export default function TopProducts() {
  return (
    <AppCard sx={{ height: "100%" }}>
      <Typography variant="h6" mb={2}>
        Top Products
      </Typography>

      <List disablePadding>
        {topProducts.map((product, index) => (
          <div key={product.id}>
            <ListItem
              secondaryAction={
                <Chip
                  color="primary"
                  size="small"
                  label={`${product.sold} Sold`}
                />
              }
            >
              <ListItemAvatar>
                <Avatar>
                  {index + 1}
                </Avatar>
              </ListItemAvatar>

              <ListItemText
                primary={product.name}
                secondary="Best Seller"
              />
            </ListItem>

            {index !== topProducts.length - 1 && (
              <Divider />
            )}
          </div>
        ))}
      </List>
    </AppCard>
  );
}