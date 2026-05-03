import React, {useEffect, useState} from 'react'
import {useUIStore} from "~/store/UIstore";
import {UserServices} from "~/lib/appwrite/services/UserServices";
import {database} from "~/lib/appwrite/client";
import {useMutation, useQueryClient} from "@tanstack/react-query";

interface UserAddModalProps {
    onSuccess?: () => void | Promise<void>
    userId?: string | null
    refetch: () => void
}

const UserAddModal = ({
                          onSuccess,
                          userId, refetch
                      }: UserAddModalProps) => {


    const isOpen = useUIStore(state => state.isUserAddOpen)
    const setIsUserAddOpen = useUIStore(state => state.setIsUserAddOpen)
    const queryClient = useQueryClient()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [role, setRole] = useState<"user" | "admin">("user")
    const [isLoading, setIsLoading] = useState(false)

    const handleClose = () => {
        setIsUserAddOpen(false)
        // 重置表单
        setName("")
        setEmail("")
        setRole("user")
    }
    const operationType = useUIStore(state => state.operationType)


    const editMutation = useMutation({
        mutationFn: ({userId, user}: { userId: string, user: User }) => dataFetch.editUser(userId, user),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"], refetchType: 'all'})
            refetch()
        },
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        const submit = new UserServices(database)
        try {
            if (operationType === "add") {
                await submit.addUser({
                    name,
                    email,
                    role,
                    joinedAt: new Date().toISOString(),
                })
            } else if (operationType === "edit") {
                await submit.editUser(
                    userId || "",
                    {
                        $id: selectedUser?.$id || "",
                        accountID: selectedUser?.accountID || "",
                        name,
                        email,
                        role,
                        joinedAt: new Date().toISOString()
                    }
                )
            }

            refetch()
            await onSuccess?.()
            handleClose()
        } catch (error) {
            // error already handled by service with toast
        } finally {
            setIsLoading(false)
        }

    }
    const selectedUser = useUIStore(state => state.selectedUser)

    useEffect(() => {
        if (operationType === "edit") {
            setName(selectedUser?.name || "")
            setEmail(selectedUser?.email || "")
            setRole(selectedUser?.role || "user")
        } else {
            // add 模式重置
            setName("")
            setEmail("")
            setRole("user")
        }
    }, [isOpen, operationType, selectedUser])


    if (!isOpen) return


    // @ts-ignore
    // @ts-ignore
    // @ts-ignore
    // @ts-ignore
    // @ts-ignore
    // @ts-ignore
    // @ts-ignore
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* 遮罩层 */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
                onClick={handleClose}
            />

            {/* 弹窗主体 */}
            <div className="relative w-full max-w-lg mx-4 animate-zoom-in">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                    {/* 头部 */}
                    <div className="h-20 bg-gradient-to-r relative">
                        <div className="absolute top-4 right-4">
                            <button
                                onClick={handleClose}
                                className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                            >
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24"
                                     stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M6 18L18 6M6 6l12 12"/>
                                </svg>
                            </button>
                        </div>
                    </div>


                    {/* 表单内容 */}
                    <div className="px-8 pb-8 pt-4">
                        <h2 className="text-2xl font-bold text-dark-100 mb-1">{operationType === "add" ? "添加用户" : "编辑用户"}</h2>
                        <p className="text-gray-100 text-sm mb-6">{operationType === "add" ? "填写用户信息以创建新账号" : "填写用户信息以编辑账号"}</p>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            {/* 姓名 */}


                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">姓名</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="请输入用户姓名"
                                    required
                                    className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* 邮箱 */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">邮箱</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@mail.com"
                                    required
                                    className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all"
                                />
                            </div>

                            {/* 角色 */}
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">角色</label>
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value as "user" | "admin")}
                                    className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all bg-white"
                                >
                                    <option value="user">普通用户</option>
                                    <option value="admin">管理员</option>
                                </select>
                            </div>

                            {/* 按钮 */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="flex-1 py-3 border border-light-400 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                                >
                                    取消
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 py-3 bg-primary-100 hover:bg-primary-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-primary-100/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"

                                >
                                    {isLoading ? (
                                        <>
                                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10"
                                                        stroke="currentColor" strokeWidth="4"/>
                                                <path className="opacity-75" fill="currentColor"
                                                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                                            </svg>
                                            添加中...
                                        </>
                                    ) : "添加用户"}
                                </button>
                            </div>
                        </form>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserAddModal
