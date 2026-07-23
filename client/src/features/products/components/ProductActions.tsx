import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";

interface Props {
  onEdit: () => void;
  onDelete: () => void;
}

export default function ProductActions({
  onEdit,
  onDelete,
}: Props) {
  return (
    <Stack direction="row" spacing={1}>
      <Tooltip title="Edit">
        <IconButton color="primary" onClick={onEdit}>
          <EditIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete">
        <IconButton color="error" onClick={onDelete}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}