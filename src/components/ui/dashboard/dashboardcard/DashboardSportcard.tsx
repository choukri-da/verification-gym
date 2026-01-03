export default function DashboardSportCard({
  sport = "Running",
  sessions = "5 sessions",
  period = "left",
  hasIncreased = true,
  backgroundImage = "",
}) {
  return (
    <div
      className="relative text-white rounded-2xl p-6 overflow-hidden bg-cover bg-center transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-pointer group min-h-[140px] flex flex-col justify-between"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundColor: backgroundImage ? undefined : "#1a1a1a",
      }}
    >
      {/* Overlay avec dégradé */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/70 transition-all" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="text-2xl sm:text-3xl font-bold italic tracking-wide text-white drop-shadow-lg">
          {sport}
        </div>

        <div className="flex justify-between items-end">
          <div className="text-base sm:text-lg text-gray-200 font-medium">
            {sessions}{" "}
            <span className="text-sm italic text-[#68071A] font-semibold">
              ({period})
            </span>
          </div>
          
          {/* Indicateur visuel */}
          <div className="w-2 h-2 rounded-full bg-[#68071A] group-hover:scale-125 transition-transform" />
        </div>
      </div>
    </div>
  );
}