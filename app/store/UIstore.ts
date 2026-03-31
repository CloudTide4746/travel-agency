import {create} from "zustand";
import type {User} from "@/app";

export interface UIStore {
    isLoginOpen: boolean;
    setIsLoginOpen: (isLoginOpen: boolean) => void;
    isUserAddOpen: boolean;
    setIsUserAddOpen: (isUserAddOpen: boolean) => void;
    operationType: OperationType;
    setOperationType: (operationType: OperationType) => void;
    selectedUserID: string;
    setSelectedUserID: (selectedUserID: string) => void;
    selectedUser: User | null;
    setSelectedUser: (selectedUser: User) => void;
    isAIGenerated: boolean;
    setIsAIGenerated: (isAIGenerated: boolean) => void;
    currentTripID: string;
    setCurrentTripID: (currentTripID: string) => void;
}

type OperationType = "add" | "edit";
export const useUIStore = create<UIStore>((set) => ({
        isLoginOpen: false,
        setIsLoginOpen: (isLoginOpen) => set({isLoginOpen}),
        isUserAddOpen: false,
        setIsUserAddOpen: (isUserAddOpen) => set({isUserAddOpen}),
        operationType: "add",
        setOperationType: (operationType) => set({operationType}),
        selectedUserID: "",
        setSelectedUserID: (selectedUserID) => set({selectedUserID}),
        selectedUser: null,
        setSelectedUser: (selectedUser) => set({selectedUser}),
        isAIGenerated: false,
        setIsAIGenerated: (isAIGenerated) => set({isAIGenerated}),
        currentTripID: "",
        setCurrentTripID: (currentTripID) => set({currentTripID}),
    })
)
