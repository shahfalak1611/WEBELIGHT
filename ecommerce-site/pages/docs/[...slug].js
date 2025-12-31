import { useRouter } from "next/router";

export default function Docs() {
  const { slug } = useRouter().query;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Docs Page</h1>
      <p>{JSON.stringify(slug)}</p>
    </div>
  );
}
