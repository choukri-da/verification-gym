import DashboardStatsCard from "./DashboardStatsCard";
import { CalendarDays, Stethoscope, FileText, Users } from "lucide-react";

type Stats = {
  appointmentsToday: number;
  inbodyTestsToday: number;
  newPatients: number;
  prescriptionsIssued: number;
};

type Props = {
  stats: Stats;
};

export default function DoctorDashboardStatsGrid({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
      <DashboardStatsCard
        title="Rendez-vous Aujourd'hui"
        value={stats.appointmentsToday}
        icon={<CalendarDays />}
      />
      <DashboardStatsCard
        title="Tests InBody Aujourd'hui"
        value={stats.inbodyTestsToday}
        icon={<Stethoscope />}
      />
      <DashboardStatsCard
        title="Nouveaux Patients"
        value={stats.newPatients}
        icon={<Users />}
      />
      <DashboardStatsCard
        title="Prescriptions Émises"
        value={stats.prescriptionsIssued}
        icon={<FileText />}
      />
    </div>
  );
}