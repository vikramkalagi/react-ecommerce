import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application Error:", error);
    console.error(info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleHome = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="sm">
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
          >
            <Paper
              elevation={4}
              sx={{
                p: 5,
                width: "100%",
                textAlign: "center",
              }}
            >
              <Typography variant="h3" gutterBottom>
                ⚠️
              </Typography>

              <Typography variant="h5" gutterBottom>
                Something went wrong
              </Typography>

              <Typography color="text.secondary" mb={4}>
                An unexpected error occurred while rendering this page.
              </Typography>

              <Stack direction="row" spacing={2} justifyContent="center">
                <Button variant="contained" onClick={this.handleReload}>
                  Reload Page
                </Button>

                <Button variant="outlined" onClick={this.handleHome}>
                  Go Home
                </Button>
              </Stack>
            </Paper>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}
