import Card from "../components/Card";

export default async function Home() {
  // Simulate server-side data fetch
  const stats = await getStats();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Users" value={stats.users} />
        <Card title="Sales" value={stats.sales} />
        <Card title="Orders" value={stats.orders} />
      </div>
    </div>
  );
}

// Fake server-side function
async function getStats() {
  return new Promise<{ users: number; sales: number; orders: number }>((resolve) =>
    setTimeout(() => resolve({ users: 1024, sales: 256, orders: 128 }), 500)
  );
}
