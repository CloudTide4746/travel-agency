import {type Databases, ID, type Models, Query} from "appwrite";
import {ClientConfig} from "~/lib/appwrite/client";
import type {User} from "@/app";
import {toast} from "sonner";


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

    async addUser(user: {
        name: string;
        email: string;
        role: "user" | "admin";
        joinedAt: Date | string;
        accountID?: string;
    }): Promise<UserDocument> {
        try {

            const response = await this.database.createDocument<UserDocument>(
                ClientConfig.dataBaseID || "",
                "users",
                ID.unique(),
                {
                    ...user,
                    accountID: user.accountID || ID.unique(),

                },
            )
            toast.success("用户添加成功")
            return response
        } catch (error: any) {
            toast.error(error?.message || "添加用户失败")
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
            toast.success("用户信息更新成功")
            return response
        } catch (error: any) {
            toast.error(error?.message || "编辑用户失败")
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
            toast.success("用户删除成功")
        } catch (error: any) {
            toast.error(error?.message || "删除用户失败")
            throw error
        }
    }

    async getUsers(page: number = 1, pageSize: number = 25): Promise<{
        users: User[],
        total: number,
        totalPages: number
    }> {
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
        } catch (error: any) {
            toast.error(error?.message || "获取用户列表失败")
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
        } catch (error: any) {
            toast.error(error?.message || "搜索用户失败")
            throw error
        }
    }
}
