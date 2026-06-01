import React, {useState} from "react";
import {useNavigate} from "react-router";
import {accountLogin, accountRegister} from "~/lib/appwrite/services/AuthServices";
import {useAuthStore} from "~/store/AuthStore";
import {toast} from "sonner";

type Mode = "login" | "register";

export default function LoginPage() {
    const navigate = useNavigate();
    const setStatus = useAuthStore((s) => s.setStatus);
    const [mode, setMode] = useState<Mode>("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password || (mode === "register" && !name)) return;

        setLoading(true);
        try {
            if (mode === "login") {
                await accountLogin(email, password);
                setStatus("loggedIn");
                navigate("/");
            } else {
                await accountRegister(email, password, name);
                toast.success("Account created. Please log in.");
                setMode("login");
                setName("");
                setEmail("");
                setPassword("");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-light-200 flex items-center justify-center">
            <div className="w-full max-w-md mx-4">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                        <img src="/assets/icons/logo.svg" alt="logo" className="w-16 h-16 bg-white rounded-full p-2"/>
                    </div>
                    <div className="pt-16 pb-8 px-8">
                        <h2 className="text-2xl font-bold text-dark-100 text-center mb-1">
                            {mode === "login" ? "Welcome back" : "Create account"}
                        </h2>
                        <p className="text-gray-500 text-center text-sm mb-6">
                            {mode === "login" ? "Sign in to continue" : "Fill in the details below"}
                        </p>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {mode === "register" && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input value={name} onChange={e => setName(e.target.value)} required
                                        placeholder="Your name"
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                                    placeholder="••••••••"
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                            </div>
                            <button type="submit" disabled={loading}
                                className="w-full py-2.5 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 disabled:opacity-50 transition">
                                {loading ? "..." : mode === "login" ? "Sign In" : "Create Account"}
                            </button>
                        </form>
                        <div className="mt-5 text-center">
                            <span className="text-sm text-gray-500">
                                {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                            </span>
                            <button onClick={() => setMode(mode === "login" ? "register" : "login")}
                                className="text-sm text-blue-500 font-medium hover:underline">
                                {mode === "login" ? "Sign up" : "Sign in"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
