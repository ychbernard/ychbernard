"use client";

import { useState } from "react";

type Kind = "reply" | "follow_up" | "proposal";

export default function EmailStudio() {
  const [kind, setKind] = useState<Kind>("reply");
  const [tone, setTone] = useState("professional and warm");
  const [clientMessage, setClientMessage] = useState("");
  const [generated, setGenerated] = useState("");
  const [subject, setSubject] = useState("Regarding your project");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  function loadDemo() {
    setKind("proposal");
    setTone("confident, consultative, and concise");
    setTo("client@example.com");
    setSubject("Proposal for your website redesign project");
    setClientMessage(
      "Hi, I'm looking for a freelancer to redesign our small business website. We need 6 pages, better mobile UX, and basic SEO setup. Budget is around $2,500 and we want to launch in 3 weeks. Can you share your approach and quote?"
    );
    setStatus("Demo content loaded. Click Generate.");
  }

  async function onGenerate() {
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, tone, clientMessage })
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(data.error ?? "Generation failed.");
      return;
    }

    setGenerated(data.email);
    setStatus("Email generated and saved.");
  }

  async function onSend() {
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/gmail/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, subject, body: generated })
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(data.error ?? "Send failed.");
      return;
    }

    setStatus("Sent successfully via Gmail.");
  }

  return (
    <section className="grid">
      <div className="card" style={{ padding: 20 }}>
        <h2>1) Input</h2>
        <p>Paste client message or summarize the conversation.</p>

        <label className="muted">Email type</label>
        <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
          <option value="reply">Professional Reply</option>
          <option value="follow_up">Follow-up</option>
          <option value="proposal">Proposal / Quotation</option>
        </select>

        <label className="muted" style={{ marginTop: 12, display: "block" }}>Tone</label>
        <input value={tone} onChange={(e) => setTone(e.target.value)} />

        <label className="muted" style={{ marginTop: 12, display: "block" }}>Client message</label>
        <textarea value={clientMessage} onChange={(e) => setClientMessage(e.target.value)} />

        <div style={{ marginTop: 14 }}>
          <button disabled={loading || !clientMessage.trim()} onClick={onGenerate}>Generate</button>
          <button className="secondary" style={{ marginLeft: 8 }} onClick={loadDemo}>Load Demo</button>
        </div>
      </div>

      <div className="card" style={{ padding: 20 }}>
        <h2>2) Generate → Send</h2>
        <p>Review, tweak, then send with Gmail.</p>

        <label className="muted">Recipient email</label>
        <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="client@email.com" />

        <label className="muted" style={{ marginTop: 12, display: "block" }}>Subject</label>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} />

        <label className="muted" style={{ marginTop: 12, display: "block" }}>Generated email</label>
        <textarea value={generated} onChange={(e) => setGenerated(e.target.value)} style={{ minHeight: 240 }} />

        <div className="row" style={{ marginTop: 14 }}>
          <button disabled={loading || !generated.trim() || !to.trim()} onClick={onSend}>Send via Gmail</button>
          <a href="/api/gmail/oauth"><button className="secondary" type="button">Connect Gmail</button></a>
          {status ? <span className="muted">{status}</span> : null}
        </div>
      </div>
    </section>
  );
}
