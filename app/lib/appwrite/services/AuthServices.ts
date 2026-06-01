import {ID} from "appwrite";
import {account} from "~/lib/appwrite/client";
import {toast} from "sonner";

export const accountRegister = async (email: string, password: string, name: string) => {
    try {
        const user = await account.create(ID.unique(), email, password, name);
        toast.success("Account created successfully.");
        return user;
    } catch (error: any) {
        toast.error(error?.message || "Account creation failed.");
        throw error;
    }
}

export const accountLogin = async (email: string, password: string) => {
    try {
        const session = await account.createEmailPasswordSession(email, password);
        toast.success("Login successful.");
        return session;
    } catch (error: any) {
        toast.error(error?.message || "Login failed.");
        throw error;
    }
};

export const accountLogout = async () => {
    try {
        await account.deleteSession("current");
        toast.success("Logged out successfully.");
    } catch (error: any) {
        toast.error(error?.message || "Logout failed.");
        throw error;
    }
};

export const checkStatus = async () => {
    try {
        const status = await account.get();
        toast.success("Account status checked successfully.");
        return status;
    } catch (error: any) {
        toast.error(error?.message || "Account status check failed.");
        throw error;
    }
}
