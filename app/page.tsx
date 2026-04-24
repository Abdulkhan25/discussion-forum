import { supabaseServer } from "@/lib/supabase-server";

export default async function Home() {
  const { data: threads } = await supabaseServer
    .from("threads")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1>Discussion Forum</h1>

      {threads?.map((t) => (
        <div key={t.id} className="card">
          <a href={`/thread/${t.id}`}>
            <h3>{t.title}</h3>
          </a>
          <p>{t.content}</p>
        </div>
      ))}
    </div>
  );
}