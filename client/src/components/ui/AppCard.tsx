import { Card, CardContent, type CardProps } from "@mui/material";

interface AppCardProps extends CardProps {}

const AppCard = ({ children, sx, ...props }: AppCardProps) => {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        transition: (theme) =>
          theme.transitions.create(["transform", "box-shadow"], {
            duration: theme.transitions.duration.shorter,
          }),

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: 8,
        },

        ...sx,
      }}
      {...props}
    >
      <CardContent
        sx={{
          p: 3,
          "&:last-child": {
            pb: 3,
          },
        }}
      >
        {children}
      </CardContent>
    </Card>
  );
};

export default AppCard;
