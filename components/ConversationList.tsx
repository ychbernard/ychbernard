import { getAdminSupabase } from "@/lib/supabase";

export default async function ConversationList() {
  let items: Array<{ id: string; kind: string; client_message: string; generated_email: string; created_at: string }> = [];

  try {
    const supabase = getAdminSupabase();
    const { data } = await supabase
      .from("conversations")
      .select("id, kind, client_message, generated_email, created_at")
      .order("created_at", { ascending: false })
      .limit(8);

    items = data ?? [];
  } catch {
    items = [];
  }

  return (
    <section className="card" style={{ marginTop: 20, padding: 20 }}>
      <h2>Recent Client Conversations</h2>
      <p>Persisted in Supabase for quick reuse and context.</p>
      <div style={{ display: "grid", gap: 10 }}>
        {items.length === 0 ? (
          <p className="muted">No saved conversations yet (or Supabase not configured).</p>
        ) : (
          items.map((item) => (
            <article key={item.id} style={{ border: "1px solid var(--border)", borderRadius: 12, padding: 12 }}>
              <div className="row" style={{ justifyContent: "space-between" }}>
                <strong>{item.kind.replace("_", " ")}</strong>
                <span className="muted">{new Date(item.created_at).toLocaleString()}</span>
              </div>
              <p><strong>Client:</strong> {item.client_message.slice(0, 140)}...</p>
              <p><strong>Draft:</strong> {item.generated_email.slice(0, 140)}...</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
