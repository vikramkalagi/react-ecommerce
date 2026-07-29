import { useMemo, useState } from "react";

import AppCard from "@/components/ui/AppCard";
import { useCustomers } from "@/features/customers/hooks/useCustomers";
import type { Customer } from "@/features/customers/types/customer.types";
import type { CustomerSchema } from "@/features/customers/validation/customer.schema";
import { PageHeader } from "@/components/common";
import CustomerToolbar from "@/features/customers/components/CustomerToolbar";
import CustomerTable from "@/features/customers/components/CustomerTable";
import CustomerDialog from "@/features/customers/components/CustomerDialog";
//import DeleteCustomerDialog from "@/features/customers/components/DeleteCustomerDialog";
import { useToast } from "@/hooks/useToast";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { Box } from "@mui/material";
import TableSkeleton from "@/components/common/TableSkeleton";
import { EmptyState } from "@/components/common/DataTable";
//import TableSkeleton from "@/components/common/TableSkeleton";

export default function CustomersPage() {
  const toast = useToast();
  const {
    data: customers = [],
    isLoading,
    create,
    update,
    remove,
  } = useCustomers();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );

  const [dialogOpen, setDialogOpen] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search);

      const matchesStatus = status === "All" || customer.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, status]);

  const handleSubmit = (data: CustomerSchema) => {
    if (selectedCustomer) {
      update.mutate(
        {
          id: selectedCustomer.id,
          data,
        },
        {
          onSuccess: () => {
            toast.success("Customer updated successfully");
            setDialogOpen(false);
            setSelectedCustomer(null);
          },
          onError: () => {
            toast.error("Failed to update customer");
          },
        },
      );
    } else {
      create.mutate(data, {
        onSuccess: () => {
          toast.success("Customer created successfully");
          setDialogOpen(false);
          setSelectedCustomer(null);
        },
        onError: () => {
          toast.error("Failed to create customer");
        },
      });
    }
  };

  return (
    <>
      <PageHeader title="Customers" subtitle="Manage customer records" />

      <AppCard>
        <CustomerToolbar
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onAdd={() => {
            setSelectedCustomer(null);
            setDialogOpen(true);
          }}
        />

        <Box sx={{ height: 550 }}>
          {isLoading ? (
            <TableSkeleton
              rows={10}
              columns="1.1fr 1.5fr 2fr 0.8fr 1fr 1.2fr 1fr 120px"
            />
          ) : filteredCustomers.length === 0 ? (
            <EmptyState message="No orders found" />
          ) : (
            <CustomerTable
              customers={filteredCustomers}
              loading={isLoading}
              onEdit={(customer) => {
                setSelectedCustomer(customer);
                setDialogOpen(true);
              }}
              onDelete={(customer) => {
                setSelectedCustomer(customer);
                setDeleteOpen(true);
              }}
            />
          )}
        </Box>
      </AppCard>

      <CustomerDialog
        open={dialogOpen}
        customer={selectedCustomer}
        onClose={() => {
          setDialogOpen(false);
          setSelectedCustomer(null);
        }}
        onSubmit={handleSubmit}
        loading={create.isPending || update.isPending}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete Customer"
        message={
          <>
            Are you sure you want to delete{" "}
            <strong>{selectedCustomer?.name}</strong>?
          </>
        }
        confirmText="Delete"
        confirmColor="error"
        loading={remove.isPending}
        onClose={() => {
          setDeleteOpen(false);
          setSelectedCustomer(null);
        }}
        onConfirm={() => {
          if (!selectedCustomer) return;

          remove.mutate(selectedCustomer.id, {
            onSuccess: () => {
              toast.success("Customer deleted successfully");
              setDeleteOpen(false);
              setSelectedCustomer(null);
            },
            onError: () => {
              toast.error("Failed to delete customer");
            },
          });
        }}
      />
    </>
  );
}
