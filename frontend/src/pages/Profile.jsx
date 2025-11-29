import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosClient";

export default function Profile() {
  const { user } = useAuth();
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    api.get("/leaves/balance").then((res) => setBalance(res.data));
  }, []);

  return (
    <div className="container-box">
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <p><strong>Role:</strong> {user?.role}</p>

      {balance && (
        <>
          <h3>Leave Balance</h3>
          <p>Sick: {balance.sickLeave}</p>
          <p>Casual: {balance.casualLeave}</p>
          <p>Vacation: {balance.vacation}</p>
        </>
      )}
    </div>
  );
}
