import { supabaseServer } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: threadId } = await params;

  const { data: thread } = await supabaseServer
    .from("threads")
    .select("*")
    .eq("id", threadId)
    .single();

  const { data: posts } = await supabaseServer
    .from("posts")
    .select("*")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });

async function addReply(formData: FormData) {
  "use server";

  console.log("🔥 ACTION FIRED");

  const content = formData.get("content");

  console.log("CONTENT:", content);
  console.log("THREAD ID:", threadId);

  const { data, error } = await supabaseServer.from("posts").insert({
    thread_id: threadId,
    content,
  });

  console.log("INSERT DATA:", data);
  console.log("INSERT ERROR:", error);
}

  return (
    <div>
      <h1>{thread?.title}</h1>
      <p>{thread?.content}</p>

      <hr />

      <h3>Replies</h3>

      {posts?.map((p) => (
        <div key={p.id} className="card">
          {p.content}
        </div>
      ))}

      <hr />

      <form action={addReply}>
        <textarea name="content" required />
        <button type="submit">Reply</button>
      </form>
    </div>
  );
}