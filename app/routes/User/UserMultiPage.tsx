import React from 'react'

export function UserMultiPageSkeleton() {
    return (
        <div className="flex justify-center items-center gap-4 mt-8 animate-zoom-in"
             style={{animationDelay: "300ms"}}>
            <div className="w-24 h-10 rounded-lg bg-white border border-light-400 animate-pulse"/>
            <div className="w-20 h-6 rounded bg-white border border-light-400 animate-pulse"/>
            <div className="w-24 h-10 rounded-lg bg-white border border-light-400 animate-pulse"/>
        </div>
    )
}

const UserMultiPage = ({
                           page,
                           setPage,
                           totalPages,
                       }: {
    page: number
    setPage: (page: number) => void
    totalPages: number
}) => {
    const handlePrevPage = () => {
        if (page > 1) {
            setPage(page - 1)
        }
    }

    const handleNextPage = () => {
        if (page < totalPages) {
            setPage(page + 1)
        }
    }

    if (totalPages <= 1) return null

    return (
        <div className="flex justify-center items-center gap-4 mt-8 animate-zoom-in"
             style={{animationDelay: "300ms"}}>
            <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-light-400 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handlePrevPage}
                disabled={page <= 1}
            >
                <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                </svg>
                <span className="text-gray-700 font-medium">上一页</span>
            </button>

            <span className="text-gray-600 font-medium">
                第 {page} / {totalPages} 页
            </span>

            <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-light-400 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleNextPage}
                disabled={page >= totalPages}
            >
                <span className="text-gray-700 font-medium">下一页</span>
                <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
            </button>
        </div>
    )
}
export default UserMultiPage
