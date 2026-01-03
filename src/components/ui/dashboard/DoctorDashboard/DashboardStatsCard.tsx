type Props = {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
};

export default function DashboardStatsCard({ title, value, icon }: Props) {
  return (
    <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-4 md:p-6 flex items-center gap-4">
      <div className="text-2xl md:text-3xl text-[#68071A]">
        {icon}
      </div>
      <div>
        <h3 className="text-sm text-gray-400 font-medium">{title}</h3>
        <p className="text-xl md:text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}