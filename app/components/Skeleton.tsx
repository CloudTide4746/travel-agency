import React from "react";

interface SkeletonProps {
    loading?: boolean;
    children: React.ReactNode;
}

export function Skeleton({loading, children}: SkeletonProps) {
    if (loading) return null;
    return <>{children}</>;
}

interface TableSkeletonProps {
    rows?: number;
}

export function TableSkeleton({rows = 5}: TableSkeletonProps) {
    return (
        <div className="w-full text-sm">
            <div className="border-b border-gray-100 bg-gray-50 px-5 py-3 flex gap-4">
                {["Name", "Email", "Phone", "Country", "Bookings", "Spent", "Status", ""].map((_, i) => (
                    <div key={i} className="h-3 bg-gray-200 rounded animate-pulse flex-1"/>
                ))}
            </div>
            {Array.from({length: rows}).map((_, rowIndex) => (
                <div key={rowIndex} className="border-b border-gray-50 px-5 py-3 flex gap-4 items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 animate-pulse shrink-0"/>
                    <div className="h-3 w-24 bg-gray-200 rounded animate-pulse flex-1"/>
                    <div className="h-3 w-32 bg-gray-100 rounded animate-pulse flex-1"/>
                    <div className="h-3 w-24 bg-gray-100 rounded animate-pulse flex-1"/>
                    <div className="h-3 w-20 bg-gray-100 rounded animate-pulse flex-1"/>
                    <div className="h-3 w-10 bg-gray-100 rounded animate-pulse flex-1"/>
                    <div className="h-3 w-16 bg-gray-100 rounded animate-pulse flex-1"/>
                    <div className="h-5 w-16 bg-gray-100 rounded-full animate-pulse flex-1"/>
                    <div className="h-6 w-14 bg-gray-100 rounded animate-pulse flex-1"/>
                </div>
            ))}
        </div>
    );
}

interface CardSkeletonProps {
    count?: number;
}

export function CardSkeleton({count = 4}: CardSkeletonProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({length: count}).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="h-40 bg-gray-200 animate-pulse"/>
                    <div className="p-4 space-y-3">
                        <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"/>
                        <div className="h-3 w-1/2 bg-gray-100 rounded animate-pulse"/>
                        <div className="h-3 w-1/3 bg-gray-100 rounded animate-pulse"/>
                    </div>
                </div>
            ))}
        </div>
    );
}
