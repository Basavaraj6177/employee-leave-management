const express = require("express");
const LeaveRequest = require("../models/LeaveRequest");
const { auth, requireManager } = require("../middleware/authMiddleware");

const router = express.Router();

// Employee stats: total applied, approved, rejected, pending
router.get("/employee", auth, async (req, res) => {
  const userId = req.user._id;
  const [total, approved, rejected, pending] = await Promise.all([
    LeaveRequest.countDocuments({ userId }),
    LeaveRequest.countDocuments({ userId, status: "approved" }),
    LeaveRequest.countDocuments({ userId, status: "rejected" }),
    LeaveRequest.countDocuments({ userId, status: "pending" }),
  ]);
  res.json({ total, approved, rejected, pending });
});

// Manager stats
router.get("/manager", auth, requireManager, async (req, res) => {
  const [total, pending, approved] = await Promise.all([
    LeaveRequest.countDocuments(),
    LeaveRequest.countDocuments({ status: "pending" }),
    LeaveRequest.countDocuments({ status: "approved" }),
  ]);
  res.json({ total, pending, approved });
});

module.exports = router;
