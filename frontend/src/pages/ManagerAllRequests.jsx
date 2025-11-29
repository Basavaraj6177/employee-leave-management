import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import toast from "react-hot-toast";

export default function ManagerAllRequests() {
  const [requests, setRequests] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    api.get("/leaves/all").then((res) => {
      setRequests(res.data);
      setFiltered(res.data);
    });
  }, []);

  const handleSearch = (e) => {
    const q = e.target.value.toLowerCase();
    const f = requests.filter(
      (r) =>
        r.userId?.name?.toLowerCase().includes(q) ||
        r.leaveType?.toLowerCase().includes(q) ||
        r.status?.toLowerCase().includes(q)
    );
    setFiltered(f);
  };

  const downloadAllPdf = async () => {
    try {
      const res = await api.get("/leaves/export/all/pdf", {
        responseType: "blob",
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "all-leave-requests.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Manager PDF downloaded.");
    } catch (err) {
      console.error("PDF download error", err);
      toast.error("Failed to download manager PDF.");
    }
  };

  return (
    <div className="page-container">
      <h2>All Leave Requests</h2>

      <div style={{ marginBottom: "10px", display: "flex", gap: "10px" }}>
        <input
          placeholder="Search by employee / leave / status"
          onChange={handleSearch}
          style={{ padding: "8px", borderRadius: "6px", flex: 1 }}
        />
        <button onClick={downloadAllPdf}>Download All as PDF</button>
      </div>

      {filtered.length === 0 ? (
        <p>No matching requests found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>Dates</th>
                <th>Status</th>
                <th>Manager Comment</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r._id}>
                  <td>{r.userId?.name}</td>
                  <td>{r.leaveType}</td>
                  <td>
                    {r.startDate?.slice(0, 10)} - {r.endDate?.slice(0, 10)}
                  </td>
                  <td>{r.status}</td>
                  <td>{r.managerComment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
