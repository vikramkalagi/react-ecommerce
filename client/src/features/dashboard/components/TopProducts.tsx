import AppCard from "@/components/common/AppCard";
import {
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";

const products = [
  {
    name: "iPhone 16",
    sales: "245 Sold",
  },
  {
    name: "MacBook Pro",
    sales: "180 Sold",
  },
  {
    name: "AirPods Pro",
    sales: "145 Sold",
  },
];

const TopProducts = () => {
  return (
    <AppCard>
      <Typography variant="h6" mb={2}>
        Top Products
      </Typography>

      <List>
        {products.map((product) => (
          <ListItem key={product.name}>
            <ListItemAvatar>
              <Avatar
                sx={{
                  width: 42,
                  height: 42,
                }}
              >
                {product.name[0]}
              </Avatar>
            </ListItemAvatar>

            <ListItemText primary={product.name} secondary={product.sales} />
          </ListItem>
        ))}
      </List>
    </AppCard>
  );
};

export default TopProducts;
