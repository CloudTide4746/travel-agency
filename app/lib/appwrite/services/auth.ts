import {account, ClientConfig, database} from "~/lib/appwrite/client";
import {ID, OAuthProvider, Query} from "appwrite";
import {toast} from "sonner";
import {UserInform} from "~/store/UserInformStore";

type UserRole = "user" | "admin";

const USERS_COLLECTION_ID = "users";

const persistCurrentUser = async (roleFallback: UserRole = "user") => {
    const accountUser = await account.get();
    const dbUser = await getExistingUser(accountUser.$id);
    const role = (dbUser?.role as UserRole | undefined) || roleFallback;

    UserInform.setSession({
        currentUserId: accountUser.$id,
        userRole: role,
        userName: dbUser?.name || accountUser.name || "",
        userEmail: dbUser?.email || accountUser.email || "",
    });

    return {accountUser, dbUser, role};
};

export const loginWithEmail = async (email: string, password: string) => {
    if (!email || !password) {
        toast.error("请输入邮箱和密码");
        return;
    }

    try {
        await account.createEmailPasswordSession(email, password);
        await persistCurrentUser();
        toast.success("登录成功");
    } catch (e: any) {
        UserInform.clearSession();
        toast.error(e?.message || "邮箱登录失败");
        throw e;
    }
};

export const registerWithEmail = async (email: string, password: string, name: string) => {
    if (!email || !password || !name) {
        toast.error("请输入姓名、邮箱和密码");
        return;
    }

    try {
        const accountUser = await account.create(ID.unique(), email, password, name);
        await account.createEmailPasswordSession(email, password);
        await storeUserData({
            accountID: accountUser.$id,
            name,
            email,
            role: "user",
        });
        await persistCurrentUser();
        toast.success("注册成功");
    } catch (e: any) {
        UserInform.clearSession();
        toast.error(e?.message || "注册失败");
        throw e;
    }
};

export const loginWithGoogle = async () => {
    try {
        account.createOAuth2Session(
            OAuthProvider.Google,
            `${window.location.origin}/`,
            `${window.location.origin}/login`,
        );
    } catch (e: any) {
        UserInform.clearSession();
        toast.error(e?.message || "Google 登录失败");
        throw e;
    }
};

export const logOutUser = async () => {
    try {
        await account.deleteSession("current");
        UserInform.clearSession();
        toast.success("已安全退出登录");
    } catch (e: any) {
        UserInform.clearSession();
        toast.error(e?.message || "退出登录失败");
        throw e;
    }
};

export const syncUserSession = async () => {
    try {
        await persistCurrentUser();
        return UserInform;
    } catch {
        UserInform.clearSession();
        return null;
    }
};

export const getUser = async () => {
    try {
        const user = await account.get();
        if (!user) return null;

        const {documents} = await database.listDocuments(
            ClientConfig.dataBaseID,
            USERS_COLLECTION_ID,
            [
                Query.equal("accountID", user.$id),
                Query.select(["name", "email", "picture", "accountID", "imageUrl", "joinedAt", "role"]),
                Query.limit(1),
            ],
        );

        if (documents.length > 0) {
            return {
                ...user,
                dbUser: documents[0],
            };
        }

        return user;
    } catch (e: any) {
        toast.error(e?.message || "获取用户失败");
        return null;
    }
};

export const getGooglePicture = async () => {
    try {
        const user = await account.get();
        return user.name;
    } catch (e: any) {
        toast.error(e?.message || "获取头像失败");
        return null;
    }
};

export const storeUserData = async (userData: {
    accountID: string;
    name: string;
    email: string;
    imageUrl?: string;
    role?: UserRole;
}) => {
    try {
        const existing = await getExistingUser(userData.accountID);
        if (existing) return existing;

        const doc = await database.createDocument(
            ClientConfig.dataBaseID,
            USERS_COLLECTION_ID,
            ID.unique(),
            {
                accountID: userData.accountID,
                name: userData.name,
                email: userData.email,
                imageUrl: userData.imageUrl || "",
                role: userData.role || "user",
                joinedAt: new Date().toISOString(),
            },
        );
        return doc;
    } catch (e: any) {
        toast.error(e?.message || "存储用户数据失败");
        throw e;
    }
};

export const getExistingUser = async (accountID?: string) => {
    try {
        if (!accountID) {
            const currentUser = await account.get();
            accountID = currentUser.$id;
        }

        const {documents} = await database.listDocuments(
            ClientConfig.dataBaseID,
            USERS_COLLECTION_ID,
            [
                Query.equal("accountID", accountID),
                Query.limit(1),
            ],
        );

        return documents.length > 0 ? documents[0] : null;
    } catch {
        return null;
    }
};
