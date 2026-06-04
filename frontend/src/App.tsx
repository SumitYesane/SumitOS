import { FloatingAssistant } from "./components/FloatingAssistant";

function App() {
  return (
    <main className="h-screen overflow-hidden bg-transparent text-ink">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:28px_28px] opacity-20" />
      <div className="relative h-full w-full p-3">
        <FloatingAssistant />
      </div>
    </main>
  );
}

export default App;
