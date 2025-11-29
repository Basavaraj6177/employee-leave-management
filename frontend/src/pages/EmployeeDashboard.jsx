import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function EmployeeDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/employee").then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div className="dashboard-container">Loading...</div>;

  const pieData = {
    labels: ["Approved", "Pending", "Rejected", "Cancelled"],
    datasets: [
      {
        data: [
          stats.approved,
          stats.pending,
          stats.rejected,
          stats.cancelled || 0, // 👈 ADDED
        ],
        backgroundColor: ["#28a745", "#ffc107", "#dc3545", "#6c757d"], // grey for cancelled
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <h2>Employee Dashboard</h2>

      <div className="dashboard-flex">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Requests</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Approved</div>
            <div className="stat-value">{stats.approved}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{stats.pending}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Rejected</div>
            <div className="stat-value">{stats.rejected}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Cancelled</div>
            <div className="stat-value">{stats.cancelled || 0}</div>
          </div>
        </div>

        <div className="chart-wrapper">
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}
