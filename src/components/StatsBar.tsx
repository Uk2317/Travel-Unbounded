import { MapIcon, UsersIcon, BuildingIcon, ClockIcon } from "./icons";

const stats = [
  { icon: <MapIcon className="w-7 h-7" />, value: "10+", label: "Destinations" },
  { icon: <UsersIcon className="w-7 h-7" />, value: "5000+", label: "Happy Travellers" },
  { icon: <BuildingIcon className="w-7 h-7" />, value: "3", label: "Global Offices" },
  { icon: <ClockIcon className="w-7 h-7" />, value: "24/7", label: "Support" },
];

export default function StatsBar() {
  return (
    <section className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center animate-fade-in-up">
              <div className="text-emerald-600 mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-emerald-600">{stat.value}</div>
              <div className="text-gray-600 mt-1 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
