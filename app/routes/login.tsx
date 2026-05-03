import React, {useState} from 'react'
import {Link, useNavigate} from "react-router";
import {loginWithEmail, registerWithEmail, loginWithGoogle} from "~/lib/appwrite/services/auth";

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            if (isLogin) {
                await loginWithEmail(email, password)
                navigate("/")
            } else {
                await registerWithEmail(email, password, name)
                navigate("/")
            }
        } catch (err: any) {
            setError(err?.message || "操作失败，请重试")
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setError("")
        try {
            await loginWithGoogle()
        } catch (err: any) {
            setError(err?.message || "Google 登录失败，请重试")
        }
    }


    return (
        <div className="min-h-screen w-full flex">
            {/* Left Panel - Branding */}
            <div
                className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-500 via-primary-100 to-navy-500 p-12 flex-col justify-between relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"/>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"/>

                {/* Logo */}
                <div className="relative z-10">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                            <img src="/assets/icons/logo.svg" alt="logo" className="w-7 h-7"/>
                        </div>
                        <span className="text-2xl font-bold text-white">Wanderly</span>
                    </Link>
                </div>


                {/* Login/Registration Form */}
                <div className="relative z-10 space-y-6">
                    <h2 className="text-2xl font-bold text-white">
                        {isLogin ? "登录" : "注册"}
                    </h2>
                </div>

                {/* Hero content */}
                <div className="relative z-10 space-y-6">
                    <h1 className="text-5xl font-bold text-white leading-tight">
                        发现你的<br/>下一段旅程
                    </h1>
                    <p className="text-lg text-white/80 max-w-md">
                        用AI规划你的完美旅行，从这里开始探索世界的每一个角落
                    </p>

                    {/* Testimonial */}
                    <div className="flex items-center gap-4 pt-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i}
                                     className="w-10 h-10 rounded-full bg-gradient-to-br from-white to-gray-200 border-2 border-white"/>
                            ))}
                        </div>
                        <p className="text-white/90 text-sm">
                            <span className="font-semibold">10,000+</span> 旅行者都在使用
                        </p>
                    </div>
                </div>

                {/* Decorative travel icons */}
                <div className="relative z-10 flex justify-end gap-8 opacity-30">
                    <div className="w-16 h-16 bg-white rounded-full"/>
                    <div className="w-12 h-12 bg-white rounded-full"/>
                    <div className="w-20 h-20 bg-white rounded-full"/>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-light-200">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="lg:hidden flex justify-center mb-8">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                                <img src="/assets/icons/logo.svg" alt="logo" className="w-6 h-6"/>
                            </div>
                            <span className="text-xl font-bold text-dark-100">Wanderly</span>
                        </Link>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-dark-100">
                                {isLogin ? "欢迎回来" : "创建账号"}
                            </h2>
                            <p className="text-gray-100 mt-2">
                                {isLogin ? "登录您的账户继续探索" : "注册一个新账户开始旅程"}
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {error && (
                                <div
                                    className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-500 text-sm text-center">
                                    {error}
                                </div>
                            )}
                            {!isLogin && (
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-gray-700">姓名</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="请输入您的姓名"
                                        className="w-full px-4 py-3.5 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all text-dark-300 placeholder:text-gray-100"
                                    />
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-gray-700">邮箱</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@mail.com"
                                    className="w-full px-4 py-3.5 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all text-dark-300 placeholder:text-gray-100"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-gray-700">密码</label>
                                    {isLogin && (
                                        <a href="#" className="text-sm text-primary-500 hover:underline">
                                            忘记密码?
                                        </a>
                                    )}
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3.5 border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all text-dark-300 placeholder:text-gray-100"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 bg-primary-100 hover:bg-primary-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-primary-100/30 active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10"
                                                    stroke="currentColor" strokeWidth="4" fill="none"/>
                                            <path className="opacity-75" fill="currentColor"
                                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                        </svg>
                                        处理中...
                                    </>
                                ) : isLogin ? "登录" : "注册"}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="mt-6 relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200"/>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-gray-100">或</span>
                            </div>
                        </div>

                        {/* Social login */}
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="mt-6 w-full py-3.5 border border-light-400 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors"
                        >
                            <img src="/assets/icons/google.svg" alt="google" className="w-5 h-5"/>
                            <span className="text-gray-700 font-medium">使用 Google 账号</span>
                        </button>

                        {/* Toggle */}
                        <div className="mt-6 text-center">
                            <span className="text-gray-100">
                                {isLogin ? "还没有账号? " : "已有账号? "}
                            </span>
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-primary-500 font-semibold hover:underline"
                            >
                                {isLogin ? "立即注册" : "立即登录"}
                            </button>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-gray-100 text-sm mt-6">
                        登录即表示您同意我们的{" "}
                        <a href="#" className="text-primary-500 hover:underline">服务条款</a>
                        {" "}和{" "}
                        <a href="#" className="text-primary-500 hover:underline">隐私政策</a>
                    </p>
                </div>
            </div>
        </div>
    )
}