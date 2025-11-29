import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ManagerDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/manager").then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div className="dashboard-container">Loading...</div>;

  const pieData = {
    labels: ["Pending", "Approved", "Rejected", "Cancelled"],
    datasets: [
      {
        data: [
          stats.pending,
          stats.approved,
          stats.rejected,
          stats.cancelled || 0, // 👈
        ],
        backgroundColor: ["#ffc107", "#28a745", "#dc3545", "#6c757d"], // grey added
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <h2>Manager Dashboard</h2>

      <div className="dashboard-flex">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Requests</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{stats.pending}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Approved</div>
            <div className="stat-value">{stats.approved}</div>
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
