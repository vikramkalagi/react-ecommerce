import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import { IconButton, Stack, Tooltip } from "@mui/material";

interface Props {
  onStatus: () => void;
  onDelete: () => void;
}

export default function OrderActions({
  onStatus,
  onDelete,
}: Props) {
  return (
    <Stack direction="row" spacing={1}>
      <Tooltip title="Update Status">
        <IconButton
          color="primary"
          onClick={onStatus}
        >
          <EditIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete">
        <IconButton
          color="error"
          onClick={onDelete}
        >
          <DeleteIcon />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}