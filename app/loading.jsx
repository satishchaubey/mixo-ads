'use client';
const CampaignCardShimmer = () => {
    return (
        <div className="">
            <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
                {/* Header Shimmer */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 space-y-2">
                        <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                    </div>
                    <div className="h-6 bg-gray-200 rounded-full w-16 animate-pulse ml-3"></div>
                </div>

                {/* Platforms Shimmer */}
                <div className="flex gap-2 mb-4">
                    <div className="h-6 bg-gray-200 rounded-full w-16 animate-pulse"></div>
                    <div className="h-6 bg-gray-200 rounded-full w-20 animate-pulse"></div>
                </div>

                {/* Budget Shimmer */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                        <div className="h-5 bg-gray-200 rounded w-full animate-pulse"></div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                        <div className="h-5 bg-gray-200 rounded w-full animate-pulse"></div>
                    </div>
                </div>

                {/* Footer Shimmer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-200 rounded-full animate-pulse"></div>
                </div>
            </div>
        </div>
    );
};

export default CampaignCardShimmer;