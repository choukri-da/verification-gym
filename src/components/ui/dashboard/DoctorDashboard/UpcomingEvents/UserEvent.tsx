interface UserEventProps {
  name: string;
  prenom: string;
  date: string;
  time: string;
}

const UserEvent: React.FC<UserEventProps> = ({ name, prenom, date, time }) => {
  return (
    <div className="flex justify-between items-start bg-gray-800/30 p-4 rounded-lg">
      {/* Left: prenom over nom */}
      <div className="text-left">
        <p className="text-sm text-gray-400">{prenom}</p>
        <p className="text-lg font-medium text-white">{name}</p>
      </div>

      {/* Right: time over date */}
      <div className="text-right">
        <p className="text-sm font-semibold text-[#68071A]">{time}</p>
        <p className="text-sm text-gray-400">{date}</p>
      </div>
    </div>
  );
};

export default UserEvent;