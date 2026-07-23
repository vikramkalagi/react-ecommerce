import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

interface Props {
  open: boolean;
  productName?: string;
  onClose: () => void;
  onDelete: () => void;
}

export default function DeleteProductDialog({
  open,
  productName,
  onClose,
  onDelete,
}: Props) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Delete Product</DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete
          <strong> {productName}</strong>?
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>

        <Button color="error" variant="contained" onClick={onDelete}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
