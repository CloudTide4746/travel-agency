import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {CustomerServices, type CustomerFilters} from "~/lib/appwrite/services/CustomerServices";
import type {Customer} from "~/index";

export function useCustomers(
    page = 1,
    pageSize = 20,
    filters?: CustomerFilters,
) {
    return useQuery({
        queryKey: ["customers", {page, pageSize, filters}],
        queryFn: () => CustomerServices.getAll(page, pageSize, filters),
        refetchInterval: 30000,
        staleTime: 0,
    });
}

export function useCreateCustomer() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Omit<Customer, "$id" | "$createdAt" | "$updatedAt">) =>
            CustomerServices.create(data),
        onSuccess: () => qc.invalidateQueries({queryKey: ["customers"]}),
    });
}

export function useUpdateCustomer() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({id, data}: { id: string; data: Partial<Customer> }) =>
            CustomerServices.update(id, data),
        onSuccess: () => qc.invalidateQueries({queryKey: ["customers"]}),
    });
}

export function useDeleteCustomer() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => CustomerServices.delete(id),
        onSuccess: () => qc.invalidateQueries({queryKey: ["customers"]}),
    });
}

export function useSearchCustomers(term: string) {
    return useQuery({
        queryKey: ["customers", "search", term],
        queryFn: () => CustomerServices.search(term),
        enabled: term.length > 0,
    });
}
