import { supabaseServer } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

export default function NewThreadPage() {
  async function createThread(formData: FormData) {
    "use server";

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    const { error } = await supabaseServer.from("threads").insert({
      title,
      content,
    });

    if (error) {
      console.error(error);
      return;
    }

    redirect("/");
  }

  return (
    <div>
      <h1>New Thread</h1>

      <form action={createThread}>
        <input name="title" placeholder="Title" required />
        <br />
        <textarea name="content" placeholder="Content" required />
        <br />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}