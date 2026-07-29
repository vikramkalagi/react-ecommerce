import { Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack spacing={3} alignItems="center">
        <Typography
          variant="h1"
          fontWeight={700}
          color="primary"
        >
          404
        </Typography>

        <Typography variant="h4">
          Page Not Found
        </Typography>

        <Typography
          color="text.secondary"
          textAlign="center"
        >
          The page you are looking for doesn't exist or has
          been moved.
        </Typography>

        <Button
          variant="contained"
          component={RouterLink}
          to="/"
          size="large"
        >
          Back to Dashboard
        </Button>
      </Stack>
    </Container>
  );
}