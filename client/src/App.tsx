import { useState } from "react";
import SummaryList from "./components/SummaryList.tsx";
import SummaryForm from "./components/SummaryForm.tsx";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
  <div className="min-h-screen bg-gray-100 p-6">
    <h1 className="text-2xl font-bold mb-4 text-blue-700">PromptHub Summaries</h1>
    <SummaryForm onCreated={() => setRefreshKey(k => k + 1)} />
    <SummaryList refreshKey={refreshKey} />
  </div>
  )
}

export default App
