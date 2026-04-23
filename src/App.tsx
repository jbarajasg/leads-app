import { useState } from "react";
import LeadsPage from "./pages/LeadsPage";
import DashboardPage from "./pages/DashboardPage";
import MainLayout from "./components/layout/MainLayout";

const App = () => {
  const [view, setView] = useState<"leads" | "dashboard">("leads");

  return (
    <MainLayout setView={setView}>
      {view === "leads" ? <LeadsPage /> : <DashboardPage />}
    </MainLayout>
  );
};

export default App;
