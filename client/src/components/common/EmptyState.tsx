import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import { Box, Button, Typography } from "@mui/material";

interface EmptyStateProps {
  title: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export default function EmptyState({
  title,
  description,
  buttonText,
  onButtonClick,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        py: 8,
        px: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <InboxOutlinedIcon
        sx={{
          fontSize: 72,
          color: "text.disabled",
          mb: 2,
        }}
      />

      <Typography
        variant="h6"
        fontWeight={600}
        gutterBottom
      >
        {title}
      </Typography>

      {description && (
        <Typography
          color="text.secondary"
          sx={{
            mb: 3,
            maxWidth: 400,
          }}
        >
          {description}
        </Typography>
      )}

      {buttonText && onButtonClick && (
        <Button
          variant="contained"
          onClick={onButtonClick}
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
}