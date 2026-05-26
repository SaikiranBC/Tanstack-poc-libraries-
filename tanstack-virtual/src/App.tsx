import { useState } from "react";

import NormalList from "./pages/NormalList";
import VirtualList from "./pages/VirtualList";

function App() {
  const [view, setView] = useState<"normal" | "virtual">(
    "normal"
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex gap-4 p-6 border-b bg-white sticky top-0 z-50">
        <button
          onClick={() => setView("normal")}
          className={`px-4 py-2 rounded-lg font-semibold ${view === "normal"
              ? "bg-red-500 text-white"
              : "bg-gray-200"
            }`}
        >
          Normal List
        </button>

        <button
          onClick={() => setView("virtual")}
          className={`px-4 py-2 rounded-lg font-semibold ${view === "virtual"
              ? "bg-green-600 text-white"
              : "bg-gray-200"
            }`}
        >
          Virtual List
        </button>
      </div>

      {view === "normal" ? (
        <NormalList />
      ) : (
        <VirtualList />
      )}
    </div>
  );
}

export default App;