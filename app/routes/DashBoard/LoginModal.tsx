import React, {useState} from 'react'
import {ClientConfig} from "~/lib/appwrite/client";
import {useUIStore} from "~/store/UIstore";


const LoginModal = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")

    const setIsLoginOpen = useUIStore(state => state.setIsLoginOpen)
    const isLogin = useUIStore(state => state.isLoginOpen)

    if (!isLogin) return null

    function onClose() {
        setIsLoginOpen(!isLogin)
    }


    return <>
        <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
        />
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-zoom-in">
            {/* 遮罩层 */}


            {/* 弹窗主体 */}
            <div className="relative w-full max-w-md mx-4 animate-zoom-in animate-zoom-out-fast">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-zoom-in">
                    {/* 头部图 */}
                    <div className="h-32 bg-gradient-to-r from-primary-500 to-blue-400 relative">
                        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                            <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg">
                                <div
                                    className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-500 rounded-full flex items-center justify-center">
                                    <img src="/assets/icons/logo.svg" alt="logo" className="w-12 h-12"/>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                        >
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24"
                                 stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        </button>
                    </div>

                    {/* 表单内容 */}
                    <div className="pt-16 pb-8 px-8">
                        <h2 className="text-2xl font-bold text-dark-100 text-center mb-2">
                            {isLogin ? "欢迎回来" : "创建账号"}
                        </h2>
                        <p className="text-gray-100 text-center mb-6">
                            {isLogin ? "登录您的账户继续" : "注册一个新账户"}
                        </p>

                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            {!isLogin && (
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">姓名</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="请输入您的姓名"
                                        className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all"
                                    />
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">邮箱</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@mail.com"
                                    className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">密码</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all"
                                />
                            </div>

                            {isLogin && (
                                <div className="flex justify-end">
                                    <a href="#" className="text-sm text-primary-500 hover:underline">
                                        忘记密码?
                                    </a>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full py-3 bg-primary-100 hover:bg-primary-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-primary-100/30 active:scale-[0.98]"
                            >
                                {isLogin ? "登录" : "注册"}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <span className="text-gray-100">
                                {isLogin ? "还没有账号? " : "已有账号? "}
                            </span>
                            <button
                                onClick={() => setIsLoginOpen(!isLogin)}
                                className="text-primary-500 font-semibold hover:underline"
                            >
                                {isLogin ? "立即注册" : "立即登录"}
                            </button>
                        </div>

                        <div className="mt-6 relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-gray-100">或</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="mt-4 w-full py-3 border border-light-400 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                        >
                            <img src="/assets/icons/google.svg" alt="google" className="w-5 h-5"/>
                            <span className="text-gray-700 font-medium">使用 Google 账号</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </>

}

export default LoginModal
