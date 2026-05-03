import React, {useEffect, useState} from 'react'
import Header from "~/components/Header";
import SearchBar from "~/routes/User/SearchBar";
import UserAddModal from "~/routes/User/UserAddModal";
import UserMultiPage from "~/routes/User/UserMultiPage";
import UserList, {UserListSkeleton} from "~/routes/User/UserList";
import {useUIStore} from "~/store/UIstore";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {database} from "~/lib/appwrite/client";
import {UserServices} from "~/lib/appwrite/services/UserServices";
import type {User} from "@/app";
import {UserInform, useUserInformStore} from "~/store/UserInformStore";
import {toast} from "sonner";

function AllUsers() {
    const [searchTerm, setSearchTerm] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")
    const [page, setPage] = useState(1)

    const setIsUserAddOpen = useUIStore(state => state.setIsUserAddOpen)
    const selectedUserID = useUIStore(state => state.selectedUserID)
    const operationType = useUIStore(state => state.operationType)
    const setOperationType = useUIStore(state => state.setOperationType)
    const userRole = useUserInformStore((state) => state.userRole)
    const queryClient = useQueryClient()
    const dataFetch = new UserServices(database)

    const {data, isLoading, error, refetch} = useQuery({
        queryKey: ["users", page, debouncedSearch],
        queryFn: () => debouncedSearch
            ? dataFetch.getSearchedUsers(debouncedSearch)
            : dataFetch.getUsers(page, 25),
        staleTime: 0,
    })

    // 从查询结果中提取数据
    const displayUsers = debouncedSearch
        ? (data as User[] || [])
        : (data as { users: User[], total: number, totalPages: number } | undefined)?.users || []
    const totalPages = debouncedSearch
        ? 1
        : (data as { users: User[], total: number, totalPages: number } | undefined)?.totalPages || 1

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm)
            // 搜索时重置到第一页
            if (searchTerm) {
                setPage(1)
            }
        }, 300)
        return () => clearTimeout(timer)
    }, [searchTerm])

    const deleteMutation = useMutation({
        mutationFn: (userId: string) => dataFetch.deleteUser(userId),
        onSuccess: () => {
            toast.success("删除成功")
            queryClient.invalidateQueries({queryKey: ["users"], refetchType: 'all'})
            refetch()
        },
    })


    const handleAddUser = () => {
        if (UserInform.userRole !== "admin") {
            toast.error("只有管理员才能添加用户")
            return
        }
        setOperationType("add")
        setIsUserAddOpen(true)
    }


    return (
        <div className="animate-zoom-in">
            {operationType === "add"
                ?
                <UserAddModal onSuccess={() => queryClient.invalidateQueries({queryKey: ["users"]})} refetch={refetch}/>
                : <UserAddModal userId={selectedUserID} refetch={refetch}
                                onSuccess={() => queryClient.invalidateQueries({queryKey: ["users"]})}/>
            }
            <div className="min-h-screen bg-light-200">
                <Header title="用户管理" description="管理平台所有用户账号"/>
                <main className="wrapper py-8">
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <button onClick={handleAddUser}
                                className="bg-gray-100 text-gray-500 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
                            添加新用户
                        </button>
                        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
                    </div>

                    {isLoading ? (
                        <UserListSkeleton/>
                    ) : (
                        <UserList filteredUsers={displayUsers} onDelete={(id) => deleteMutation.mutate(id)}/>
                    )}

                    {!isLoading && displayUsers.length === 0 && (
                        <div className="text-center py-16 animate-zoom-in">
                            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24"
                                 stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                            </svg>
                            <p className="text-gray-100 text-lg">未找到匹配的用户</p>
                            <p className="text-gray-100 text-sm mt-1">试试调整搜索条件</p>
                        </div>
                    )}

                    <UserMultiPage
                        page={page}
                        setPage={setPage}
                        totalPages={totalPages}
                    />
                </main>
            </div>
        </div>
    )
}

export default AllUsers
