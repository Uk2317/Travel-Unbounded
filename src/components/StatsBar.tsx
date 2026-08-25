"use client";

import { MapIcon, UsersIcon, BuildingIcon, ClockIcon } from "./icons";
import { useCountUp, useScrollReveal } from "@/lib/hooks";

const stats = [
  { icon: <MapIcon className="w-7 h-7" />, value: 10, suffix: "+", label: "Destinations" },
  { icon: <UsersIcon className="w-7 h-7" />, value: 5000, suffix: "+", label: "Happy Travellers" },
  { icon: <BuildingIcon className="w-7 h-7" />, value: 3, suffix: "", label: "Global Offices" },
];

function StatItem({ icon, value, suffix, label }: typeof stats[0]) {
  const { ref, count } = useCountUp(value, 2000);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="text-emerald-600 mb-2">{icon}</div>
      <div className="text-3xl md:text-4xl font-bold text-emerald-600">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-gray-600 mt-1 text-sm">{label}</div>
    </div>
  );
}

function SupportStat() {
  const { ref, isVisible } = useScrollReveal(0.5);
  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="text-emerald-600 mb-2"><ClockIcon className="w-7 h-7" /></div>
      <div className={`text-3xl md:text-4xl font-bold text-emerald-600 transition-all duration-500 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
        24/7
      </div>
      <div className="text-gray-600 mt-1 text-sm">Support</div>
    </div>
  );
}

export default function StatsBar() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="bg-white border-b" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
          <SupportStat />
        </div>
      </div>
    </section>
  );
}
