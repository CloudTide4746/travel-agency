import {ID, Query} from "appwrite";
import {database} from "~/lib/appwrite/client";
import {ClientConfig} from "~/lib/appwrite/client";
import {toast} from "sonner";
import type {Customer} from "~/index";

const CUSTOMERS_COLLECTION_ID = "customers";

export interface CustomerFilters {
    search?: string;
    country?: string;
    status?: "active" | "inactive";
}

export const CustomerServices = {
    async getAll(
        page: number = 1,
        pageSize: number = 20,
        filters?: CustomerFilters,
    ): Promise<{ customers: Customer[]; total: number; totalPages: number }> {
        try {
            const queries = [Query.limit(pageSize), Query.offset((page - 1) * pageSize)];

            if (filters?.search) {
                queries.push(Query.contains("name", filters.search));
            }
            if (filters?.country) {
                queries.push(Query.equal("country", filters.country));
            }
            if (filters?.status) {
                queries.push(Query.equal("status", filters.status));
            }

            const response = await database.listDocuments(
                ClientConfig.dataBaseID || "",
                CUSTOMERS_COLLECTION_ID,
                queries,
            );
            return {
                customers: response.documents as unknown as Customer[],
                total: response.total,
                totalPages: Math.ceil(response.total / pageSize),
            };
        } catch (e: any) {
            toast.error(e?.message || "Failed to load customers");
            throw e;
        }
    },

    async create(customer: Omit<Customer, "$id" | "$createdAt" | "$updatedAt">): Promise<Customer> {
        try {
            const response = await database.createDocument(
                ClientConfig.dataBaseID || "",
                CUSTOMERS_COLLECTION_ID,
                ID.unique(),
                customer,
            );
            toast.success("Customer created successfully");
            return response as unknown as Customer;
        } catch (e: any) {
            toast.error(e?.message || "Failed to create customer");
            throw e;
        }
    },

    async update(id: string, data: Partial<Customer>): Promise<Customer> {
        try {
            const response = await database.updateDocument(
                ClientConfig.dataBaseID || "",
                CUSTOMERS_COLLECTION_ID,
                id,
                data,
            );
            toast.success("Customer updated successfully");
            return response as unknown as Customer;
        } catch (e: any) {
            toast.error(e?.message || "Failed to update customer");
            throw e;
        }
    },

    async delete(id: string): Promise<void> {
        try {
            await database.deleteDocument(
                ClientConfig.dataBaseID || "",
                CUSTOMERS_COLLECTION_ID,
                id,
            );
            toast.success("Customer deleted");
        } catch (e: any) {
            toast.error(e?.message || "Failed to delete customer");
            throw e;
        }
    },

    async search(term: string): Promise<Customer[]> {
        try {
            const response = await database.listDocuments(
                ClientConfig.dataBaseID || "",
                CUSTOMERS_COLLECTION_ID,
                [Query.limit(50), Query.contains("name", term)],
            );
            return response.documents as unknown as Customer[];
        } catch (e: any) {
            toast.error(e?.message || "Search failed");
            throw e;
        }
    },
};
