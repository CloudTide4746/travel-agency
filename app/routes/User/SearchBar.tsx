import React from 'react'

export function SearchBarSkeleton() {
    return (
        <div>
            <div className="relative flex-1">
                <div className="w-full h-[50px] bg-white border border-light-400 rounded-xl animate-pulse"/>
                <div
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-light-200 animate-pulse"/>
            </div>
        </div>
    )
}

const SearchBar = ({searchTerm, setSearchTerm}: {
    searchTerm: string,
    setSearchTerm: (term: string) => void,
}) => {

    return (
        <div>
            <div className="relative flex-1">
                <input
                    type="text"
                    placeholder="搜索用户姓名或邮箱..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-light-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-transparent transition-all"
                />
                <svg
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-100"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
            </div>
        </div>
    )
}
export default SearchBar
