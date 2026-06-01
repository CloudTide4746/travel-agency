import {create} from "zustand";
import {persist} from "zustand/middleware";


interface AuthStore {
    status: "loggedIn" | "loggedOut";
    setStatus: (status: "loggedIn" | "loggedOut") => void;
}

export const useAuthStore = create<AuthStore>()(persist(
        (set) => ({
            status: "loggedOut",
            setStatus: (status) => set({status}),
        }),
        {
            name: "auth-store",

        }
    )
);
