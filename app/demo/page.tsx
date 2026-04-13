import Link from "next/link";
import EmailStudio from "@/components/EmailStudio";

export default function DemoPage() {
  return (
    <main className="container">
      <div className="card" style={{ padding: 20, marginBottom: 16 }}>
        <h1>Live Demo</h1>
        <p>
          This demo works even without an OpenAI key by using a safe fallback template. Click <strong>Load Demo</strong>, then
          <strong> Generate</strong> to preview the workflow.
        </p>
        <div className="row">
          <Link href="/dashboard"><button className="secondary">Go to Full Dashboard</button></Link>
        </div>
      </div>
      <EmailStudio />
    </main>
  );
}
