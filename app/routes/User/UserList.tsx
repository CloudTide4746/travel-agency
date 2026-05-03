import React from 'react'
import type {User} from "~/index";
import {useUIStore} from "~/store/UIstore";
import {database} from "~/lib/appwrite/client";
import {UserServices} from "~/lib/appwrite/services/UserServices";
import {toast} from "sonner";
import {UserInform} from "~/store/UserInformStore";

function UserInformation({user}: { user: User }) {
    return (
        <div className="flex items-center gap-4 flex-1">
            <div className="w-14 h-14 rounded-full bg-light-200 flex items-center justify-center">
                <span className="text-xl font-semibold text-gray-600">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-dark-100">{user.name}</h3>
                <p className="text-sm text-gray-100">{user.email}</p>
            </div>
        </div>
    )
}

function EditButton({user, userId}: { userId: string, user: User }) {
    const isOpen = useUIStore(state => state.isUserAddOpen)
    const setIsUserAddOpen = useUIStore(state => state.setIsUserAddOpen)
    const setOperationType = useUIStore(state => state.setOperationType)
    const setSelectedUser = useUIStore(state => state.setSelectedUser)
    const selectedUserID = useUIStore(state => state.selectedUserID)
    const setSelectedUserID = useUIStore(state => state.setSelectedUserID)

    function handleEditClick() {
        if (UserInform.userRole !== "admin") {
            toast.error("只有管理员才能编辑用户")
            return
        }
        setSelectedUserID(userId)
        setSelectedUser(user)
        setIsUserAddOpen(true)
        setOperationType("edit")
    }

    return (
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => handleEditClick()}
        >
            <svg className="w-5 h-5 text-gray-100" fill="none" viewBox="0 0 24 24"
                 stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
            </svg>
        </button>
    )
}

function DeleteButton({userId, onDelete}: { userId: string, onDelete: (userId: string) => void }) {
    return (
        <button className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                onClick={() => {
                    if (UserInform.userRole !== "admin") {
                        toast.error("只有管理员才能删除用户")
                        return
                    }
                    onDelete(userId)
                }}
        >
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24"
                 stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
        </button>
    )
}

function UserListSkeletonCard({index}: { index: number }) {
    return (
        <div
            className="bg-white rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 md:justify-between shadow-100 animate-zoom-in"
            style={{animationDelay: `${index * 100}ms`}}
        >
            <div className="flex items-center gap-4 flex-1 w-full">
                <div className="w-14 h-14 rounded-full bg-light-200 animate-pulse"/>
                <div className="flex-1 space-y-2 w-full">
                    <div className="h-4 w-32 bg-light-200 rounded-md animate-pulse"/>
                    <div className="h-3 w-48 bg-light-200 rounded-md animate-pulse"/>
                </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="h-8 w-20 bg-light-200 rounded-full animate-pulse"/>
                <div className="h-8 w-20 bg-light-200 rounded-full animate-pulse"/>
            </div>

            <div className="h-4 w-28 bg-light-200 rounded-md animate-pulse"/>

            <div className="flex gap-2">
                <div className="w-9 h-9 rounded-lg bg-light-200 animate-pulse"/>
                <div className="w-9 h-9 rounded-lg bg-light-200 animate-pulse"/>
            </div>
        </div>
    )
}

export function UserListSkeleton({count = 5}: { count?: number }) {
    return (
        <div className="grid gap-4">
            {Array.from({length: count}).map((_, index) => (
                <UserListSkeletonCard key={index} index={index}/>
            ))}
        </div>
    )
}

const UserList = ({filteredUsers, onDelete}: {
    filteredUsers: User[],
    onDelete: (userId: string) => void
}) => {
    return (
        <div className="grid gap-4">
            {filteredUsers.map((user, index) => (
                <div
                    key={user.$id}
                    className="bg-white rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 md:justify-between shadow-100 hover:shadow-200xw"
                    style={{animationDelay: `${index * 100}ms`}}
                >
                    {/* 用户信息 */}
                    <UserInformation user={user}/>


                    {/* 角色 */}
                    <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            user.role === "admin" ? "bg-pink-50 text-pink-500" : "bg-light-100 text-gray-700"
                        }`}>
                            {user.role === "admin" ? "管理员" : "普通用户"}
                        </span>
                    </div>

                    {/* 加入日期 */}
                    <div className="text-sm text-gray-100">
                        加入于 {user.joinedAt}
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex gap-2">
                        <EditButton userId={user.$id} user={user}/>
                        <DeleteButton userId={user.$id} onDelete={onDelete}/>
                    </div>
                </div>
            ))}
        </div>
    )
}
export default UserList
