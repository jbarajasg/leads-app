import { useState } from "react";
import LeadsPage from "./pages/LeadsPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  const [view, setView] = useState<"leads" | "dashboard">("leads");

  return (
    <div>
      <div className="flex gap-4 p-4 bg-white shadow">
        <button onClick={() => setView("leads")}>Leads</button>
        <button onClick={() => setView("dashboard")}>Dashboard</button>
      </div>

      {view === "leads" ? <LeadsPage /> : <DashboardPage />}
    </div>
  );
}

export default App;