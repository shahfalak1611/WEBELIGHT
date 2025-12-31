export default function Navbar() {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Welcome, Admin</h1>
      <div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-500 transition">
          Logout
        </button>
      </div>
    </header>
  );
}
