import {type Databases, ID, type Models, Query} from "appwrite";
import {ClientConfig} from "~/lib/appwrite/client";
import type {User} from "@/app";


export interface AddUserRequest {
    name: string
    email: string
    role: "user" | "admin"
    joinedAt: string
}

interface UserDocument extends Models.Document {
    name: string
    email: string
    accountID: string
    joinedAt: string
    role: "user" | "admin"
}

export class UserServices {
    constructor(private database: Databases) {
    }

    async addUser(user: AddUserRequest): Promise<UserDocument> {
        try {
            console.log(ClientConfig)
            const response = await this.database.createDocument<UserDocument>(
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

    async editUser(userId: string, user: User): Promise<UserDocument> {
        try {
            const response = await this.database.updateDocument<UserDocument>(
                ClientConfig.dataBaseID || "",
                "users",
                userId,
                {
                    ...user,
                    accountID: userId,
                },
            )
            console.log("编辑用户成功:", response)
            return response
        } catch (error) {
            console.error("编辑用户失败:", error)
            throw error
        }
    }

    async deleteUser(id: string): Promise<void> {
        try {
            await this.database.deleteDocument(
                ClientConfig.dataBaseID || "",
                "users",
                id,
            )
            console.log("删除用户成功:", id)
        } catch (error) {
            console.error("删除用户失败:", error)
            throw error
        }
    }

    async getUsers(page: number = 1, pageSize: number = 25): Promise<{ users: User[], total: number, totalPages: number }> {
        try {
            const response = await this.database.listDocuments<UserDocument>(
                ClientConfig.dataBaseID || "",
                "users",
                [Query.limit(pageSize), Query.offset((page - 1) * pageSize),
                ]
            )

            const users = response.documents.map((doc) => ({
                $id: doc.$id,
                $createdAt: doc.$createdAt,
                $updatedAt: doc.$updatedAt,
                accountID: doc.accountID,
                name: doc.name,
                email: doc.email,
                role: doc.role,
                joinedAt: doc.joinedAt,
            }))

            return {
                users,
                total: response.total,
                totalPages: Math.ceil(response.total / pageSize)
            }
        } catch (error) {
            console.error("获取用户失败:", error)
            throw error
        }
    }

    async getSearchedUsers(searchTerm: string): Promise<User[]> {
        try {
            const response = await this.database.listDocuments<UserDocument>(
                ClientConfig.dataBaseID || "",
                "users",
                [Query.limit(1000), Query.contains("name", searchTerm)]
            )

            return response.documents.map((doc) => ({
                $id: doc.$id,
                $createdAt: doc.$createdAt,
                $updatedAt: doc.$updatedAt,
                accountID: doc.accountID,
                name: doc.name,
                email: doc.email,
                role: doc.role,
                joinedAt: doc.joinedAt,
            }))
        } catch (error) {
            console.error("搜索用户失败:", error)
            throw error
        }
    }

    //
    // async getSearchedUsers(searchTerm: string): Promise<User[]> {
    //     console.log(searchTerm)
    //     try {
    //         const response = await this.database.listDocuments<UserDocument>(
    //             ClientConfig.dataBaseID || "",
    //             "users",
    //             [Query.search("name", searchTerm), Query.search("email", searchTerm), Query.limit(1000)],
    //         )
    //         return response.documents.map((doc) => ({
    //             $id: doc.$id,
    //             $createdAt: doc.$createdAt,
    //             $updatedAt: doc.$updatedAt,
    //             accountID: doc.accountID,
    //             name: doc.name,
    //             email: doc.email,
    //             role: doc.role,
    //             joinedAt: doc.joinedAt,
    //         }))
    //     } catch (error) {
    //         console.error("搜索用户失败:", error)
    //         throw error
    //     }
    // }
}