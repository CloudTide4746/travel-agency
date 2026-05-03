import {ID, type Models, Query} from "appwrite";
import {ClientConfig, database} from "~/lib/appwrite/client";
import type {Trip} from "@/app";
import {toast} from "sonner";

const TRIPS_COLLECTION_ID = "Trips";

export const TripServices = {
    async getAllTrips(page: number = 1, pageSize: number = 25) {
        try {
            const response = await database.listDocuments(
                ClientConfig.dataBaseID || "",
                TRIPS_COLLECTION_ID,
                [Query.limit(pageSize), Query.offset((page - 1) * pageSize)],
            );
            return {
                trips: response.documents as unknown as Trip[],
                total: response.total,
                totalPages: Math.ceil(response.total / pageSize),
            };
        } catch (e: any) {
            toast.error(e?.message || "获取行程列表失败");
            throw e;
        }
    },

    async createTrip(trip: Omit<Trip, "$id" | "$createdAt" | "$updatedAt">) {
        try {
            const response = await database.createDocument(
                ClientConfig.dataBaseID || "",
                TRIPS_COLLECTION_ID,
                ID.unique(),
                trip,
            );
            toast.success("行程创建成功");
            return response;
        } catch (e: any) {
            toast.error(e?.message || "创建行程失败");
            throw e;
        }
    },

    async getTrip(id: string) {
        try {
            const response = await database.getDocument(
                ClientConfig.dataBaseID || "",
                TRIPS_COLLECTION_ID,
                id,
            );
            return response as unknown as Trip;
        } catch (e: any) {
            toast.error(e?.message || "获取行程详情失败");
            throw e;
        }
    },

    async updateTrip(id: string, trip: Partial<Trip>) {
        try {
            const response = await database.updateDocument(
                ClientConfig.dataBaseID || "",
                TRIPS_COLLECTION_ID,
                id,
                trip,
            );
            toast.success("行程更新成功");
            return response as unknown as Trip;
        } catch (e: any) {
            toast.error(e?.message || "更新行程失败");
            throw e;
        }
    },

    async deleteTrip(id: string) {
        try {
            await database.deleteDocument(
                ClientConfig.dataBaseID || "",
                TRIPS_COLLECTION_ID,
                id,
            );
            toast.success("行程删除成功");
        } catch (e: any) {
            toast.error(e?.message || "删除行程失败");
            throw e;
        }
    },

    async searchTrips(searchTerm: string) {
        try {
            const response = await database.listDocuments(
                ClientConfig.dataBaseID || "",
                TRIPS_COLLECTION_ID,
                [Query.limit(100), Query.contains("name", searchTerm)],
            );
            return response.documents as unknown as Trip[];
        } catch (e: any) {
            toast.error(e?.message || "搜索行程失败");
            throw e;
        }
    },
};
