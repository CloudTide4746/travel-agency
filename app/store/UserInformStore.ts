import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";

type UserRole = "" | "user" | "admin";

interface UserInformStore {
    isLoggedIn: boolean;
    setIsLoggedIn: (isLoggedIn: boolean) => void;
    currentUserId: string;
    setCurrentUserId: (currentUserId: string) => void;
    userRole: UserRole;
    setUserRole: (userRole: UserRole) => void;
    userName: string;
    setUserName: (userName: string) => void;
    userEmail: string;
    setUserEmail: (userEmail: string) => void;
    setSession: (session: {
        currentUserId: string;
        userRole?: UserRole;
        userName?: string;
        userEmail?: string;
    }) => void;
    clearSession: () => void;
}

const emptySession = {
    isLoggedIn: false,
    currentUserId: "",
    userRole: "" as UserRole,
    userName: "",
    userEmail: "",
};

export const useUserInformStore = create<UserInformStore>()(
    persist(
        (set) => ({
            ...emptySession,
            setIsLoggedIn: (isLoggedIn: boolean) => set({isLoggedIn}),
            setCurrentUserId: (currentUserId: string) => set({currentUserId}),
            setUserRole: (userRole: UserRole) => set({userRole}),
            setUserName: (userName: string) => set({userName}),
            setUserEmail: (userEmail: string) => set({userEmail}),
            setSession: ({currentUserId, userRole = "user", userName = "", userEmail = ""}) => set({
                isLoggedIn: true,
                currentUserId,
                userRole,
                userName,
                userEmail,
            }),
            clearSession: () => set(emptySession),
        }),
        {
            name: "travel-agency-user-session",
            storage: createJSONStorage(() => localStorage),
            partialize: ({isLoggedIn, currentUserId, userRole, userName, userEmail}) => ({
                isLoggedIn,
                currentUserId,
                userRole,
                userName,
                userEmail,
            }),
        },
    ),
);

export const UserInform = {
    get isLoggedIn() {
        return useUserInformStore.getState().isLoggedIn;
    },
    setIsLoggedIn: (isLoggedIn: boolean) => useUserInformStore.getState().setIsLoggedIn(isLoggedIn),
    get currentUserId() {
        return useUserInformStore.getState().currentUserId;
    },
    setCurrentUserId: (currentUserId: string) => useUserInformStore.getState().setCurrentUserId(currentUserId),
    get userRole() {
        return useUserInformStore.getState().userRole;
    },
    setUserRole: (userRole: UserRole) => useUserInformStore.getState().setUserRole(userRole),
    get userName() {
        return useUserInformStore.getState().userName;
    },
    setUserName: (userName: string) => useUserInformStore.getState().setUserName(userName),
    get userEmail() {
        return useUserInformStore.getState().userEmail;
    },
    setUserEmail: (userEmail: string) => useUserInformStore.getState().setUserEmail(userEmail),
    setSession: (session: Parameters<UserInformStore["setSession"]>[0]) => useUserInformStore.getState().setSession(session),
    clearSession: () => useUserInformStore.getState().clearSession(),
}
