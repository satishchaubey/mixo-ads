'use client';

import { useSelector } from "react-redux";


export default function Error() {

    return (
        <div className="rounded-xl p-6 bg-white shadow-lg border border-gray-100 animate-pulse transition duration-500">
            {/* Title & Status Shimmer */}
            <div className="flex justify-between items-start mb-4">
                <div className="h-6 w-3/5 bg-gray-200 rounded"></div>
                <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
            </div>

            {/* Platforms Shimmer */}
            <div className="flex gap-2 mb-4">
                <div className="h-4 w-1/4 bg-blue-100 rounded-full"></div>
                <div className="h-4 w-1/5 bg-blue-100 rounded-full"></div>
            </div>

            {/* Info Shimmer */}
            <div className="space-y-3">
                <div className="h-3 w-4/5 bg-gray-200 rounded"></div>
                <div className="h-3 w-3/4 bg-gray-200 rounded"></div>
                <div className="h-3 w-1/2 bg-gray-200 rounded"></div>
                <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
            </div>
        </div>
    );
}
