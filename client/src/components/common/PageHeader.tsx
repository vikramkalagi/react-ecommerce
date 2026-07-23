import type { ReactNode } from "react";

import {
  Box,
  Breadcrumbs,
  Link,
  Stack,
  Typography,
} from "@mui/material";

import NavigateNextIcon from "@mui/icons-material/NavigateNext";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
}

const PageHeader = ({
  title,
  subtitle,
  breadcrumbs,
  actions,
}: PageHeaderProps) => {
  const items = breadcrumbs ?? [
    { label: "Home" },
    { label: title },
  ];

  return (
    <Box mb={4}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        spacing={2}
      >
        <Box>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            sx={{ mb: 1 }}
          >
            {items.map((item, index) => {
              const isLast = index === items.length - 1;

              if (item.href && !isLast) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    underline="hover"
                    color="inherit"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <Typography
                  key={item.label}
                  variant="body2"
                  color={isLast ? "text.primary" : "text.secondary"}
                  fontWeight={isLast ? 500 : 400}
                >
                  {item.label}
                </Typography>
              );
            })}
          </Breadcrumbs>

          <Typography variant="h4" fontWeight={700}>
            {title}
          </Typography>

          {subtitle && (
            <Typography
              variant="body1"
              color="text.secondary"
              mt={0.5}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        {actions && <Box>{actions}</Box>}
      </Stack>
    </Box>
  );
};

export default PageHeader;