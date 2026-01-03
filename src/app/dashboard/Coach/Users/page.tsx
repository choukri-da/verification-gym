"use client";
import CoachUsersSearching from "@/components/ui/dashboard/CoachDashboard/CoachUsersSeaching";
export default function CoachUsersPage() {
    return (
        <div className="mt-4 mb-4">
        <h1 className="font-black text-2xl mb-4">Diet Section</h1>
        <CoachUsersSearching
          title="Search for Users"
          subtitle="Find users to enter their profiles"
        />
      </div>
    )};