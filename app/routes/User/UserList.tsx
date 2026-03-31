import React from 'react'
import type {User} from "@/app";

function UserInformation({user}: { user: User }) {
    return (
        <div className="flex items-center gap-4 flex-1">
            <div className="relative">
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-light-200"
                />
                <span
                    className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${
                        user.status === "active" ? "bg-success-500" :
                            user.status === "pending" ? "bg-yellow-500" : "bg-gray-400"
                    }`}/>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-dark-100">{user.name}</h3>
                <p className="text-sm text-gray-100">{user.email}</p>
            </div>
        </div>
    )
}

const UserList = ({filteredUsers, setFilterStatus, getStatusStyle, user}: {
    filteredUsers: User[],
    setFilterStatus: (status: string) => void,
    getStatusStyle: (status: string) => string,
    user: User[]
}) => {
    return (
        <div className="grid gap-4">
            {filteredUsers.map((user, index) => (
                <div
                    key={user.id}
                    className="bg-white rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 md:justify-between shadow-100 hover:shadow-200xw animate-zoom-in"
                    style={{animationDelay: `${index * 100}ms`}}
                >
                    {/* 用户信息 */}
                    <UserInformation user={user}/>


                    {/* 角色和状态 */}
                    <div className="flex items-center gap-3">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    user.role === "Admin" ? "bg-pink-50 text-pink-500" :
                                        user.role === "Editor" ? "bg-navy-50 text-navy-500" :
                                            "bg-light-100 text-gray-700"
                                }`}>
                                    {user.role}
                                </span>
                        <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(user.status)}`}>
                                    {user.status === "active" ? "活跃" :
                                        user.status === "pending" ? "待审核" : "未激活"}
                                </span>
                    </div>

                    {/* 加入日期 */}
                    <div className="text-sm text-gray-100">
                        加入于 {user.joinedDate}
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <svg className="w-5 h-5 text-gray-100" fill="none" viewBox="0 0 24 24"
                                 stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                            </svg>
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24"
                                 stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}
export default UserList
