import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import toast from "react-hot-toast";

export default function MyRequests() {
  const [requests, setRequests] = useState([]);

  const load = () => {
    api.get("/leaves/my-requests").then((res) => setRequests(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    try {
      await api.delete(`/leaves/${id}`);
      toast.success("Leave request cancelled.");
      load();
    } catch (err) {
      console.error(err);
      toast.error("Failed to cancel request.");
    }
  };

  const downloadPdf = async () => {
    try {
      const res = await api.get("/leaves/export/pdf", {
        responseType: "blob",
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "my-leave-report.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("PDF downloaded.");
    } catch (err) {
      console.error("PDF download error", err);
      toast.error("Failed to download PDF.");
    }
  };

  return (
    <div className="page-container">
      <h2>My Leave Requests</h2>

      <div style={{ marginBottom: "10px", textAlign: "right" }}>
        <button onClick={downloadPdf}>Download PDF Report</button>
      </div>

      {requests.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Dates</th>
                <th>Status</th>
                <th>Manager Comment</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r._id}>
                  <td>{r.leaveType}</td>
                  <td>
                    {r.startDate?.slice(0, 10)} - {r.endDate?.slice(0, 10)}
                  </td>
                  <td>{r.status}</td>
                  <td>{r.managerComment}</td>
                  <td>
                    {r.status === "pending" && (
                      <button onClick={() => cancel(r._id)}>Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
