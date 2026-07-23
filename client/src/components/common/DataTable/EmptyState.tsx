import InboxIcon from "@mui/icons-material/Inbox";
import { Box, Typography } from "@mui/material";

interface Props {
  message?: string;
}

export default function EmptyState({
  message = "No records found",
}: Props) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height={400}
      gap={2}
    >
      <InboxIcon
        sx={{
          fontSize: 70,
          color: "text.disabled",
        }}
      />

      <Typography color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
}