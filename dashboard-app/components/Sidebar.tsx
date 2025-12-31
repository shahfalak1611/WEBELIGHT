export default function Sidebar() {
  return (
    <aside className="w-64 bg-indigo-600 text-white flex flex-col p-6">
      <h2 className="text-2xl font-bold mb-10">Dashboard</h2>
      <nav className="flex flex-col space-y-4">
        <a href="/" className="hover:bg-indigo-500 px-3 py-2 rounded">Home</a>
        <a href="/dashboard" className="hover:bg-indigo-500 px-3 py-2 rounded">Analytics</a>
        <a href="/dashboard/reports" className="hover:bg-indigo-500 px-3 py-2 rounded">Reports</a>
      </nav>
    </aside>
  );
}
