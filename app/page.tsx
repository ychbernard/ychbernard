import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container" style={{ paddingTop: 56 }}>
      <section className="card" style={{ padding: 32 }}>
        <div className="badge">Built for freelancers</div>
        <h1 style={{ marginTop: 14 }}>DealFlow AI</h1>
        <p style={{ fontSize: "1.1rem", maxWidth: 640 }}>
          Generate polished replies, follow-ups, and proposals in seconds. Save conversation history,
          send via Gmail, and monetize with subscriptions.
        </p>
        <div className="row" style={{ marginTop: 20 }}>
          <Link href="/dashboard"><button>Open Dashboard</button></Link>
          <Link href="/demo"><button className="secondary">View Demo</button></Link>
          <a href="#features"><button className="secondary">See Features</button></a>
        </div>
      </section>

      <section id="features" className="grid" style={{ marginTop: 24 }}>
        {[
          "AI replies to client messages",
          "Follow-up + proposal templates",
          "One-click Gmail delivery",
          "Supabase auth + conversation archive"
        ].map((feature) => (
          <article className="card" key={feature} style={{ padding: 20 }}>
            <h2>{feature}</h2>
            <p>Designed for a fast input → generate → send workflow.</p>
          </article>
        ))}
      </section>
    </main>
  );
}
