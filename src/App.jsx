import Home from "./pages/Home";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">
          🚀 Crypto Tracker
        </h1>
        <Home />
      </div>
    </div>
  );
}

export default App;
