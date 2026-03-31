import React from 'react'

const UserFilter = ({filterStatus, setFilterStatus}: {
    filterStatus: string,
    setFilterStatus: (status: string) => void
}) => {
    return (
        <div className="flex gap-2">
            {["all", "active", "pending", "inactive"].map((status) => (
                <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all ${
                        filterStatus === status
                            ? "bg-primary-100 text-white"
                            : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                >
                    {status === "all" ? "全部" :
                        status === "active" ? "活跃" :
                            status === "pending" ? "待审核" : "未激活"}
                </button>
            ))}
        </div>
    )
}
export default UserFilter
