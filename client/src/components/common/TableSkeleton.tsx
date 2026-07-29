import { Box, Paper, Skeleton, Stack } from "@mui/material";

interface TableSkeletonProps {
  rows?: number;
  columns?: string;
  height?: number | string;
}

export default function TableSkeleton({
 rows = 8,
  columns = "2fr 1.2fr 1fr 1fr 120px",
  height = 550,
}: TableSkeletonProps) {
  const columnCount = columns.split(" ").length;

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        height,
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Box
        display="grid"
        gridTemplateColumns={columns}
        gap={2}
        px={2}
        py={2}
        borderBottom={1}
        borderColor="divider"
      >
        {Array.from({ length: columnCount }).map((_, index) => (
          <Skeleton key={index} height={28} />
        ))}
      </Box>

      {/* Rows */}
      <Box sx={{ flex: 1 }}>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <Box
            key={rowIndex}
            display="grid"
            gridTemplateColumns={columns}
            gap={2}
            px={2}
            py={2}
            alignItems="center"
            borderBottom={rowIndex === rows - 1 ? 0 : 1}
            borderColor="divider"
          >
            {Array.from({
              length: columnCount,
            }).map((_, columnIndex) =>
              columnIndex === columnCount - 1 ? (
                <Stack key={columnIndex} direction="row" spacing={1}>
                  <Skeleton variant="circular" width={32} height={32} />

                  <Skeleton variant="circular" width={32} height={32} />
                </Stack>
              ) : (
                <Skeleton key={columnIndex} height={24} />
              ),
            )}
          </Box>
        ))}
      </Box>

      {/* Footer */}
      <Box
        display="flex"
        justifyContent="flex-end"
        px={2}
        py={2}
        borderTop={1}
        borderColor="divider"
      >
        <Skeleton width={220} height={36} />
      </Box>
    </Paper>
  );
}
