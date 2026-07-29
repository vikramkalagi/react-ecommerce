import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { IconButton, Stack, Tooltip } from "@mui/material";

interface Props {
  onEdit: () => void;
  onDelete: () => void;
}

export default function CustomerActions({
  onEdit,
  onDelete,
}: Props) {
  return (
    <Stack
      direction="row"
      spacing={1}
      justifyContent="center"
    >
      <Tooltip title="Edit">
        <IconButton
          color="primary"
          size="small"
          onClick={onEdit}
        >
          <EditOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete">
        <IconButton
          color="error"
          size="small"
          onClick={onDelete}
        >
          <DeleteOutlineOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}