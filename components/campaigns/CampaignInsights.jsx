"use client";

import { fetchCampaigns } from "@/redux/slices/campaignSlice";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CampaignCard from "./CampaignCard";
import CountUp from "react-countup";
import CampaignCardShimmer from "@/app/loading";


// Main Component
const CampaignInsights = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.campaigns);

  useEffect(() => {
    dispatch(fetchCampaigns());
  }, [dispatch]);

  if (loading || (!data || !data.campaigns || data.campaigns.length === 0)) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6 animate-pulse"></div>
          <div className="h-8 bg-gray-200 rounded w-64 mb-6 animate-pulse"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {[...Array(10)].map((_, index) => (
            <CampaignCardShimmer key={index} />
          ))}
        </div>

      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Campaign Insights</h2>
          <p className="text-gray-600 mt-2">Manage and monitor your advertising campaigns</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">
            <CountUp end={data.campaigns.length} duration={3} />
          </p>
          <p className="text-sm text-gray-500">Total Campaigns</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.campaigns.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </div>
  );
};

export default CampaignInsights;