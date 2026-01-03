export default function CoachQuickActions() {
    const actions = [
      "+ Add New User",
      "Schedule Session",
      "Create Diet Plan",
    ];
  
    return (
      <div className="flex flex-wrap gap-4">
        {actions.map((label, idx) => (
          <button
            key={idx}
            className="bg-yellow-400 text-black px-6 py-2 rounded-md font-semibold hover:bg-yellow-300 transition"
          >
            {label}
          </button>
        ))}
      </div>
    );
  }
  