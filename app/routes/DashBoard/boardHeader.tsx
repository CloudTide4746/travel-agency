import React from 'react'
import {Header, StatsCard} from "@/components";

function BoardHeader({user, setIsLoginOpen, IsLoginOpen}: {
    user: { name?: string },
    setIsLoginOpen: (isLoginOpen: boolean) => void,
    IsLoginOpen: boolean
}) {
    return (
        <div className="flex justify-between items-center mb-6">
            <Header title={`Welcome ${user.name ? user.name : "Guest"} 👋🏻`}
                    description={"实时跟踪活动，趋势，以及受欢迎的景点"}
            />
            <button
                onClick={() => {
                    setIsLoginOpen(!IsLoginOpen)
                    console.log("IsLoginOpen", IsLoginOpen)
                    console.log("asdasd")
                }}
                className="px-4 py-2 bg-primary-100 hover:bg-primary-500 text-white font-medium rounded-lg transition-colors"
            >
                登录
            </button>
        </div>
    )
}

export default BoardHeader
