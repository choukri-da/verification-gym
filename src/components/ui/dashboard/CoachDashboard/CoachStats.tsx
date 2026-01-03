type Props = {
  stats: {
    totalUsers: number;
    dietsToday: number;
    upcomingSessions: number;
  };
};

export default function CoachStats({ stats }: Props) {
  const items = [
    { label: "Athlètes Totaux", value: stats.totalUsers },
    { label: "Régimes Aujourd'hui", value: stats.dietsToday },
    { label: "Sessions à Venir", value: stats.upcomingSessions },
  ];

  return (
    <div className="grid grid-cols-3 sm:grid-cols-3 gap-4 md:gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-4 md:p-6 text-center"
        >
          <div className="text-3xl md:text-4xl font-bold text-white mb-2">
            {item.value}
          </div>
          <div className="text-gray-400 text-sm md:text-base">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}