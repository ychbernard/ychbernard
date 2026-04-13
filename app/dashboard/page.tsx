import EmailStudio from "@/components/EmailStudio";
import ConversationList from "@/components/ConversationList";

export default function DashboardPage() {
  return (
    <main className="container">
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 18 }}>
        <div>
          <h1>DealFlow Dashboard</h1>
          <p>Input client context → generate AI draft → send via Gmail.</p>
        </div>
        <span className="badge">Subscription-ready</span>
      </div>
      <EmailStudio />
      <ConversationList />
    </main>
  );
}
