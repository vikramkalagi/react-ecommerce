import { useState } from "react";

import { Box, Card, CardContent, Typography } from "@mui/material";

import CustomerDialog from "../components/CustomerDialog";
import CustomerTable from "../components/CustomerTable";
import CustomerToolbar from "../components/CustomerToolbar";

import { useCustomers } from "../hooks/useCustomers";
import { useCustomerDialog } from "../hooks/useCustomerDialog";
import { useToast } from "@/hooks/useToast";

import type { Customer } from "../types/customer.types";
import type { CustomerSchema } from "../validations/customer.schema";

export default function CustomersPage() {
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [isActive, setIsActive] = useState<boolean | "">("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const { open, selectedCustomer, openCreate, openEdit, close } =
    useCustomerDialog();

  const { data, isLoading, create, update, remove } = useCustomers({
    page,
    limit: pageSize,
    search,
    sortBy,
    sortOrder,
    isActive: isActive === "" ? undefined : isActive,
  });

  const customers = data?.data ?? [];
  const total = data?.meta.total ?? 0;

  const handleSubmit = async (customer: CustomerSchema) => {
    if (selectedCustomer) {
      update.mutate(
        {
          id: selectedCustomer.id,
          data: customer,
        },
        {
          onSuccess: () => {
            toast.success("Customer updated successfully");
          },
          onError: () => {
            toast.error("Failed to update customer");
          },
        },
      );
    } else {
      create.mutate(customer, {
        onSuccess: () => {
          toast.success("Customer created successfully");
        },
        onError: () => {
          toast.error("Failed to create customer");
        },
      });
    }
    close();
  };

  const handleDelete = async (customer: Customer) => {
    if (!window.confirm(`Delete ${customer.firstName} ${customer.lastName}?`))
      return;

    remove.mutate(customer.id, {
      onSuccess: () => {
        toast.success("Customer deleted successfully");
      },
      onError: () => {
        toast.error("Failed to delete customer");
      },
    });
  };

  return (
    <Box>
      <Typography variant="h4" mb={3}>
        Customers
      </Typography>

      <Card>
        <CardContent>
          <CustomerToolbar
            search={search}
            isActive={isActive}
            onSearchChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            onStatusChange={(value) => {
              setIsActive(value);
              setPage(1);
            }}
            onAdd={openCreate}
          />

          <CustomerTable
            customers={customers}
            total={total}
            page={page}
            pageSize={pageSize}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            onSortChange={(field, order) => {
              setSortBy(field);
              setSortOrder(order);
            }}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>

      <CustomerDialog
        open={open}
        customer={selectedCustomer}
        onClose={close}
        onSubmit={handleSubmit}
        loading={create.isPending || update.isPending}
      />
    </Box>
  );
}
