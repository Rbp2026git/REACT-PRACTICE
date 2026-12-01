import { useState } from "react";
import WidgetCard from "./components/WidgetCard";
import ProfileCard from "./components/ProfileCard";
import CrashCounter from "./components/CrashCounter";
import ErrorLab from "./components/ErrorLab";
import "./App.css";

function App() {
  // const [user, setUser] = useState({
  //   name: "Adrina Patel",
  //   role: "React Learner",
  // });
  const [user, setUser] = useState(null);
  const [logs, setLogs] = useState([]);

  const handleUser = () => {
    setUser({
      name: "Raushan Bhai Patel",
      role: "React Learner",
    });
  };
  const handleError = (name, message) => {
    setLogs((prev) => [...prev, `${name}: ${message}`]);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* <h2>{logs.length > 0 ? `Logs (${logs.length})` : "No logs"}</h2> */}
      <h1 className="mb-4 text-2xl font-bold text-slate-900">
        Crash-Proof-Dashboard
      </h1>

      <div className="grid gap-4 md:grid-cols-2">
        <WidgetCard
          title="Profile-rbp"
          resetKey={user?.name}
          onError={handleError}
        >
          <ProfileCard user={user} />
        </WidgetCard>

        <WidgetCard
          title="CrashCounter"
          onError={handleError}
        >
          <CrashCounter />
        </WidgetCard>

        <WidgetCard 
          title= "Error Lab"
          onError={handleError}
        >
          <ErrorLab />
        </WidgetCard>

        <WidgetCard 
          title="Safe Widget" 
          onError={handleError}
        >
          <p className="text-sm text-slate-600">Main hamesha chalta hoon.</p>
        </WidgetCard>

      </div>

      <button
        onClick={handleUser}
        className="mt-3 rounded bg-blue-600 px-3 py-1 text-white hover:bg-purple-700"
      >
        User data load karo
      </button>

      <div className="mt-4 rounded-lg bg-white p-4 text-sm">
        <h2>Error log ({logs.length})</h2>
        {logs.length === 0 && 
          <p lassName="text-slate-500">
            Abhi Koi error nahi.
          </p>
        }

        <ul className="list-disc pl-5">
          { logs.map((log, i) => (
            <li key={i}>{log}</li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default App;
