import {type Databases, ID, type Models} from "appwrite";
import {ClientConfig} from "~/appwrite/client";

export interface AddUserRequest {
    name: string
    email: string
    role: "user" | "admin"
    imageUrl: string
    joinedAt: string
}

interface UserDocument extends Models.Document {
    name: string
    email: string
    accountID: string
    imageUrl?: string
    joinedAt: string
    role: "user" | "admin"
}

export class UserServices {
    async addUser(database: Databases, user: AddUserRequest): Promise<UserDocument> {
        try {
            const response = await database.createDocument<UserDocument>(
                ClientConfig.dataBaseID || "",
                "users",
                ID.unique(),
                {
                    ...user,
                    accountID: ID.unique(),
                },
            )
            console.log("添加用户成功:", response)
            return response
        } catch (error) {
            console.error("添加用户失败:", error)
            throw error
        }
    }
}