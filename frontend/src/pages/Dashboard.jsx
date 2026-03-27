import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [alerts, setAlerts] = useState([]);
  const [role, setRole] = useState("");
  const [form, setForm] = useState({
    patientId: "",
    heartRate: "",
    oxygenLevel: "",
    systolic: "",
    diastolic: ""
  });

  // Decode role from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role);
    }

    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const res = await API.get("/api/alerts");
      setAlerts(res.data);
    } catch {
      console.log("Error fetching alerts");
    }
  };

  // Add health data (Care Manager)
  const handleSubmit = async () => {
    try {
      await API.post("/api/health", {
        patientId: form.patientId,
        heartRate: Number(form.heartRate),
        oxygenLevel: Number(form.oxygenLevel),
        bloodPressure: {
          systolic: Number(form.systolic),
          diastolic: Number(form.diastolic)
        }
      });

      alert("Health data added");
      fetchAlerts();
    } catch {
      alert("Error adding data");
    }
  };

  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-3xl mb-6 font-bold">Dashboard</h1>

      {/* ROLE DISPLAY */}
      <p className="mb-4 text-lg">Role: {role}</p>

      {/* CARE MANAGER FORM */}
      {role === "care_manager" && (
        <div className="backdrop-blur-xl bg-white/10 p-6 rounded-xl mb-6 w-full max-w-md">
          <h2 className="text-xl mb-4">Add Health Data</h2>

          <input
            placeholder="Patient ID"
            className="input"
            onChange={(e) =>
              setForm({ ...form, patientId: e.target.value })
            }
          />

          <input
            placeholder="Heart Rate"
            className="input"
            onChange={(e) =>
              setForm({ ...form, heartRate: e.target.value })
            }
          />

          <input
            placeholder="Oxygen Level"
            className="input"
            onChange={(e) =>
              setForm({ ...form, oxygenLevel: e.target.value })
            }
          />

          <input
            placeholder="Systolic BP"
            className="input"
            onChange={(e) =>
              setForm({ ...form, systolic: e.target.value })
            }
          />

          <input
            placeholder="Diastolic BP"
            className="input"
            onChange={(e) =>
              setForm({ ...form, diastolic: e.target.value })
            }
          />

          <button
            onClick={handleSubmit}
            className="bg-green-500 w-full mt-3 p-2 rounded"
          >
            Submit
          </button>
        </div>
      )}

      {/* PARENT EMERGENCY BUTTON */}
      {role === "parent" && (
        <button
          onClick={() => alert("Emergency Alert Sent 🚨")}
          className="bg-red-500 p-3 rounded mb-6"
        >
          🚨 Emergency
        </button>
      )}

      {/* ALERTS */}
      <h2 className="text-2xl mb-4">Alerts</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {alerts.length === 0 ? (
          <p>No alerts yet</p>
        ) : (
          alerts.map((a, i) => (
            <div
              key={i}
              className="backdrop-blur-xl bg-white/10 p-4 rounded-xl shadow-lg"
            >
              <p className="font-semibold">{a.message}</p>
              <span className="text-sm text-gray-300">{a.type}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}