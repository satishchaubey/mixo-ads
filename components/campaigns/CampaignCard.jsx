import CountUp from "react-countup";
import {
  FaDollarSign,
  FaCalendar,
  FaBuilding,
  FaPlay,
  FaPause,
  FaStop,
  FaFacebook,
  FaGoogle,
  FaTiktok,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

const statusConfig = {
  active: {
    icon: FaPlay,
    color: "bg-green-100 text-green-700 border-green-200",
    label: "Active",
  },
  paused: {
    icon: FaPause,
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    label: "Paused",
  },
  completed: {
    icon: FaStop,
    color: "bg-gray-100 text-gray-700 border-gray-200",
    label: "Completed",
  },
};

const platformConfig = {
  meta: { icon: FaFacebook, text: "text-blue-700", bg: "bg-blue-100" },
  facebook: { icon: FaFacebook, text: "text-blue-700", bg: "bg-blue-100" },
  google: { icon: FaGoogle, text: "text-red-700", bg: "bg-red-100" },
  tiktok: { icon: FaTiktok, text: "text-gray-700", bg: "bg-gray-100" },
  instagram: { icon: FaInstagram, text: "text-pink-700", bg: "bg-pink-100" },
  twitter: { icon: FaTwitter, text: "text-sky-700", bg: "bg-sky-100" },
  linkedin: { icon: FaLinkedin, text: "text-blue-800", bg: "bg-blue-100" },
};

const CampaignCard = ({ campaign }) => {
  const statusInfo = statusConfig[campaign.status] || statusConfig.completed;
  const StatusIcon = statusInfo.icon;

  return (
    <div className="group border border-gray-200 rounded-2xl p-6 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
            {campaign.name}
          </h3>

          <div className="flex items-center mt-1 text-sm text-gray-500">
            <FaBuilding className="w-3 h-3 mr-1" />
            <span className="truncate">Brand: {campaign.brand_id}</span>
          </div>
        </div>

        <div
          className={`flex items-center gap-1 px-3 py-1 rounded-full border ${statusInfo.color} ml-3`}
        >
          <StatusIcon className="w-3 h-3" />
          <span className="text-xs font-medium">{statusInfo.label}</span>
        </div>
      </div>

      {/* Platforms */}
      <div className="flex flex-wrap gap-2 mb-4">
        {campaign.platforms.map((platform) => {
          const platformInfo = platformConfig[platform] || platformConfig.meta;
          const PlatformIcon = platformInfo.icon;

          return (
            <div
              key={platform}
              className={`flex items-center gap-1 px-3 py-1 rounded-full ${platformInfo.bg} ${platformInfo.text}`}
            >
              <PlatformIcon className="w-3 h-3" />
              <span className="text-xs font-medium capitalize">{platform}</span>
            </div>
          );
        })}
      </div>

      {/* Budget Info */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <FaDollarSign className="w-3 h-3 text-green-500" />
            <span className="font-medium">Total Budget</span>
          </div>
          <p className="text-lg font-bold text-gray-900">
            <CountUp end={campaign.budget} duration={1.5} separator="," />
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <FaDollarSign className="w-3 h-3 text-blue-500" />
            <span className="font-medium">Daily Budget</span>
          </div>
          <p className="text-lg font-bold text-gray-900">
            <CountUp end={campaign.daily_budget} duration={1.5} separator="," />
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <FaCalendar className="w-3 h-3" />
          <span>
            {new Date(campaign.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
      </div>
    </div>
  );
};

export default CampaignCard;
