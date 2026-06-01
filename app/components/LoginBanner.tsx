import React, {useState} from "react";
import {accountLogin, accountRegister} from "~/lib/appwrite/services/AuthServices";
import {useAuthStore} from "~/store/AuthStore";

type Mode = "login" | "register";

export default function LoginBanner() {
    const authStatus = useAuthStore((s) => s.status);
    const setStatus = useAuthStore((s) => s.setStatus);
    const [mode, setMode] = useState<Mode>("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    if (authStatus === "loggedIn") return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;
        if (mode === "register" && !name) return;

        setLoading(true);
        try {
            if (mode === "login") {
                const session = await accountLogin(email, password);
                setStatus("loggedIn");
            } else {
                await accountRegister(email, password, name);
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
        <div className="w-full bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-md mx-auto px-4 py-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <img src="/assets/icons/logo.svg" alt="logo" className="size-8"/>
                        <span className="font-semibold text-gray-700">
                            {mode === "login" ? "Sign in to continue" : "Create your account"}
                        </span>
                    </div>
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        {mode === "register" && (
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Name"
                                className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        )}
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-1.5 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
                        >
                            {loading ? "..." : mode === "login" ? "Login" : "Register"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setMode(mode === "login" ? "register" : "login")}
                            className="px-3 py-1.5 text-sm text-blue-500 hover:underline"
                        >
                            {mode === "login" ? "Register" : "Login"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
