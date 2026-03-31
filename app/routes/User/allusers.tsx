import React, {useState} from 'react'
import {Header, UserAddModal} from "@/components";
import type {User} from "~/index";
import {getFilteredUsers, mockUsers} from "@/app/constants/UserMock";
import SearchBar from "@/components/users/SearchBar";
import UserFilter from "@/components/users/UserFilter";
import UserMultiPage from "@/components/users/UserMultiPage";
import UserList from "@/components/users/UserList";
import {useUIStore} from "~/store/UIstore";

// 模拟数据


function allusers() {
    const [searchTerm, setSearchTerm] = useState("")
    const [filterStatus, setFilterStatus] = useState<string>("all")
    const isUserAddOpen = useUIStore(state => state.isUserAddOpen)
    const setIsUserAddOpen = useUIStore(state => state.setIsUserAddOpen)

    const filteredUsers = getFilteredUsers(searchTerm, filterStatus)
    const getStatusStyle = (status: string) => {
        switch (status) {
            case "active":
                return "bg-success-50 text-success-500"
            case "inactive":
                return "bg-gray-100 text-gray-500"
            case "pending":
                return "bg-yellow-50 text-yellow-600"
            default:
                return "bg-gray-100 text-gray-500"
        }
    }

    function handleAddUser() {
        setIsUserAddOpen(true)
        console.log("添加新用户")
    }

    return (
        <div className="animate-zoom-in">
            <UserAddModal/>
            <div className="min-h-screen bg-light-200">
                <Header title="用户管理" description="管理平台所有用户账号"/>
                <main className="wrapper py-8">
                    {/* 搜索和筛选区域 */}
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        {/* 搜索框 */}
                        <button onClick={handleAddUser}
                                className="bg-gray-100 text-gray-500 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
                            添加新用户
                        </button>
                        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
                        {/* 状态筛选 */}
                        <UserFilter filterStatus={filterStatus} setFilterStatus={setFilterStatus}/>
                    </div>

                    {/* 用户列表 */}
                    <UserList filteredUsers={filteredUsers} setFilterStatus={setFilterStatus}
                              getStatusStyle={getStatusStyle} user={filteredUsers}/>

                    {/* 空状态 */}
                    {filteredUsers.length === 0 && (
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

                    {/* 分页 */}
                    <UserMultiPage/>
                </main>
            </div>
        </div>
    )
}

export default allusers
