import { Box, Typography, Breadcrumbs } from "@mui/material";

import NavigateNextIcon from "@mui/icons-material/NavigateNext";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <Box mb={4}>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        sx={{ mb: 1 }}
      >
        <Typography variant="body2" color="text.secondary">
          Home
        </Typography>

        <Typography variant="body2" color="text.primary" fontWeight={500}>
          {title}
        </Typography>
      </Breadcrumbs>

      <Typography variant="h4" fontWeight={700} mb={0.5}>
        {title}
      </Typography>

      {subtitle && (
        <Typography variant="body1" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default PageHeader;
