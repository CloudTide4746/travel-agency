import {account, ClientConfig, database} from "~/lib/appwrite/client";
import {OAuthProvider, Query, ID} from "appwrite";
import {redirect} from "react-router";

const USERS_COLLECTION_ID = "users"; // TODO: 替换为你的 users collection ID

export const loginWithGoogle = async () => {
    try {
        account.createOAuth2Session(
            OAuthProvider.Google,
            `${window.location.origin}/`, // 成功后跳转地址
            `${window.location.origin}/login`       // 失败后跳转地址
        )
    } catch (e) {
        console.error("Google登录失败:", e)
        throw e
    }
}

export const logOutUser = async () => {
    try {
        await account.deleteSession("current")
    } catch (e) {
        console.error("登出失败:", e)
        throw e
    }
}

export const getUser = async () => {
    try {
        const user = await account.get()
        if (!user) return null

        // 查找数据库中是否已有该用户
        const {documents} = await database.listDocuments(
            ClientConfig.dataBaseID,
            ClientConfig.projectID,
            [
                Query.equal("accountID", user.$id),
                Query.select(["name", "email", "picture", "accountID", "imageUrl", "joinedAt"]),
            ]
        )

        if (documents.length > 0) {
            return {
                ...user,
                dbUser: documents[0],
            }
        }

        return user
    } catch (e) {
        console.error("获取用户失败:", e)
        return null
    }
}

export const getGooglePicture = async () => {
    try {
        const user = await account.get()
        return user.name // Appwrite OAuth 用户没有预存 picture，需从 getUser 后的 dbUser.imageUrl 取
    } catch (e) {
        console.error("获取 Google 头像失败:", e)
        return null
    }
}

export const storeUserData = async (userData: {
    accountID: string
    name: string
    email: string
    imageUrl?: string
}) => {
    try {
        // 先检查是否已存在
        const existing = await getExistingUser(userData.accountID)
        if (existing) return existing

        const doc = await database.createDocument(
            ClientConfig.dataBaseID,
            ClientConfig.projectID,
            ID.unique(),
            {
                accountID: userData.accountID,
                name: userData.name,
                email: userData.email,
                imageUrl: userData.imageUrl || "",
                joinedAt: new Date().toISOString(),
            }
        )
        return doc
    } catch (e) {
        console.error("存储用户数据失败:", e)
        throw e
    }
}

export const getExistingUser = async (accountID?: string) => {
    try {
        if (!accountID) {
            const currentUser = await account.get()
            accountID = currentUser.$id
        }

        const {documents} = await database.listDocuments(
            ClientConfig.dataBaseID,
            ClientConfig.projectID,
            [
                Query.equal("accountID", accountID),
                Query.limit(1),
            ]
        )

        return documents.length > 0 ? documents[0] : null
    } catch (e) {
        console.error("检查已存在用户失败:", e)
        return null
    }
}