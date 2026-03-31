import React from 'react'

const UserMultiPage = () => {
    return (
        <div className="flex justify-center items-center gap-2 mt-8 animate-zoom-in"
             style={{animationDelay: "300ms"}}>
            <button className="p-2 rounded-lg hover:bg-white transition-colors disabled:opacity-50" disabled>
                <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
                </svg>
            </button>
            {[1, 2, 3].map((page) => (
                <button
                    key={page}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                        page === 1 ? "bg-primary-100 text-white" : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                >
                    {page}
                </button>
            ))}
            <button className="p-2 rounded-lg hover:bg-white transition-colors">
                <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
            </button>
        </div>
    )
}
export default UserMultiPage
