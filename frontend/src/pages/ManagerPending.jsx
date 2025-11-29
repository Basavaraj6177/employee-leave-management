import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import toast from "react-hot-toast";

export default function ManagerPending() {
  const [requests, setRequests] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const load = () => {
    api.get("/leaves/pending").then((res) => {
      setRequests(res.data);
      setFiltered(res.data);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const act = async (id, action) => {
    try {
      await api.put(`/leaves/${id}/${action}`, { managerComment: "" });
      toast.success(`Leave ${action}ed successfully.`);
      load();
    } catch (err) {
      console.error(err);
      toast.error(`Failed to ${action} leave.`);
    }
  };

  const handleSearch = (e) => {
    const q = e.target.value.toLowerCase();
    const f = requests.filter(
      (r) =>
        r.userId?.name?.toLowerCase().includes(q) ||
        r.leaveType?.toLowerCase().includes(q)
    );
    setFiltered(f);
  };

  return (
    <div className="page-container">
      <h2>Pending Leave Requests</h2>

      <input
        placeholder="Search by employee name / leave type"
        onChange={handleSearch}
        style={{ marginBottom: "15px", padding: "8px", width: "100%", borderRadius: "6px" }}
      />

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
                <th>Days</th>
                <th>Reason</th>
                <th>Action</th>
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
                  <td>{r.totalDays}</td>
                  <td>{r.reason}</td>
                  <td>
                    <button onClick={() => act(r._id, "approve")}>Approve</button>{" "}
                    <button onClick={() => act(r._id, "reject")}>Reject</button>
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
