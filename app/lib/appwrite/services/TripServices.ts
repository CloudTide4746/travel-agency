import {ID, type Models} from "appwrite";
import {ClientConfig, database} from "~/lib/appwrite/client";
import type {Trip} from "@/app";
import type {TripData} from "~/constants";

const TRIPS_COLLECTION_ID = "Trips";

export const TripServices = {
    async getAllTrips() {
        const response = await database.listDocuments(
            ClientConfig.dataBaseID || "",
            TRIPS_COLLECTION_ID,
        );
        return response
    },

    async createTrip(trip: Trip) {
        return await database.createDocument(
            ClientConfig.dataBaseID || "",
            TRIPS_COLLECTION_ID,
            ID.unique(),
            trip,
        );
    },

    async getTrip(id: string) {
        return await database.getDocument(
            ClientConfig.dataBaseID || "",
            TRIPS_COLLECTION_ID,
            id,
        );

    }
}
