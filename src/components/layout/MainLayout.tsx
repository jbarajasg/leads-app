import { useState, type ReactElement } from "react";

const MainLayout = ({
  children,
  setView,
}: {
  children: ReactElement | ReactElement[];
  setView: (v: "leads" | "dashboard") => void;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="hidden md:block w-64 bg-white shadow-lg p-4">
        <SidebarContent setView={setView} />
      </aside>

      {open && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden">
          <div className="bg-white w-64 h-full p-4">
            <SidebarContent setView={setView} />
            <button
              onClick={() => setOpen(false)}
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg w-full md:w-auto"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 w-full">
        <div className="md:hidden bg-white p-4 shadow flex justify-between items-center">
          <h1 className="font-bold">Leads App</h1>
          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg w-full md:w-auto"
          >
            ☰
          </button>
        </div>

        <div className="p-2 md:p-4">{children}</div>
      </main>
    </div>
  );
};

export default MainLayout;

const SidebarContent = ({
  setView,
}: {
  setView: (v: "leads" | "dashboard") => void;
}) => {
  return (
    <>
      <h2 className="text-xl font-bold mb-6">Leads App</h2>

      <nav className="space-y-2">
        <button
          onClick={() => setView("leads")}
          className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          Leads
        </button>

        <button
          onClick={() => setView("dashboard")}
          className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          Dashboard
        </button>
      </nav>
    </>
  );
};
