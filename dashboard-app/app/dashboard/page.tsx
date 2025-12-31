import Card from "../../components/Card";

export default async function Dashboard() {
  const reports = await getReports();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Analytics Reports</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {reports.map((r) => (
          <Card key={r.id} title={r.name} value={r.value} />
        ))}
      </div>
    </div>
  );
}

async function getReports() {
  return new Promise<{ id: number; name: string; value: number }[]>((resolve) =>
    setTimeout(
      () =>
        resolve([
          { id: 1, name: "Revenue", value: 12000 },
          { id: 2, name: "New Users", value: 300 },
          { id: 3, name: "Orders", value: 450 },
          { id: 4, name: "Products Sold", value: 700 },
        ]),
      500
    )
  );
}
