import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: React.ReactNode;

  confirmText?: string;
  cancelText?: string;

  loading?: boolean;

  confirmColor?:
    | "primary"
    | "error"
    | "warning"
    | "success"
    | "info";

  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  confirmColor = "primary",
  onClose,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      maxWidth="xs"
      fullWidth
      disableEscapeKeyDown={loading}
      onClose={(_, reason) => {
        if (
          loading &&
          (reason === "backdropClick" ||
            reason === "escapeKeyDown")
        ) {
          return;
        }

        onClose();
      }}
    >
      <DialogTitle>
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
        >
          <WarningAmberRoundedIcon
            color="warning"
            fontSize="large"
          />

          <Typography
            variant="h6"
            fontWeight={600}
          >
            {title}
          </Typography>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Box py={1}>
          <Typography
            component="div"
            color="text.secondary"
          >
            {message}
          </Typography>

          <Typography
            variant="body2"
            color="error.main"
            mt={2}
            fontWeight={500}
          >
            This action cannot be undone.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          onClick={onClose}
          disabled={loading}
          variant="outlined"
        >
          {cancelText}
        </Button>

        <Button
          variant="contained"
          color={confirmColor}
          onClick={onConfirm}
          disabled={loading}
        >
          {loading
            ? `${confirmText}...`
            : confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}