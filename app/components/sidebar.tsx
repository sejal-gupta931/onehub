import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-slate-900 p-5">
      <h2 className="text-xl mb-6">OneHub</h2>

      <ul className="space-y-4">
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/notes">Notes</Link></li>
        <li><Link href="/tasks">Tasks</Link></li>
        <li><Link href="/calendar">Calendar</Link></li>
      </ul>
    </div>
  );
}