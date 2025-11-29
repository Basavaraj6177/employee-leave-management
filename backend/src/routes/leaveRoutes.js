const express = require("express");
const { sendEmail } = require("../utils/email");
const LeaveRequest = require("../models/LeaveRequest");
const User = require("../models/User");
const { auth, requireManager } = require("../middleware/authMiddleware");
const PDFDocument = require("pdfkit");

const router = express.Router();

// Helper to compute totalDays (simple)
const calcDays = (start, end) => {
  const diff = (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24) + 1;
  return Math.max(1, Math.round(diff));
};

// Employee: apply leave
// Create leave + notify manager
// Create leave + compute totalDays + notify manager
router.post("/", auth, async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    // ✅ Calculate totalDays from start & end date
    const start = new Date(startDate);
    const end = new Date(endDate);

    // difference in days (inclusive of both start & end)
    const oneDayMs = 24 * 60 * 60 * 1000;
    let diffDays = Math.round((end - start) / oneDayMs) + 1;
    if (isNaN(diffDays) || diffDays < 1) diffDays = 1; // fallback safety

    const leave = new LeaveRequest({
      userId: req.user._id,
      leaveType,
      startDate,
      endDate,
      reason,
      status: "pending",
      totalDays: diffDays,       // 👈 IMPORTANT
    });

    await leave.save();

    // Email to manager
    const employeeLabel =
      req.user?.name || req.user?.email || "An employee";

    const managerEmail = process.env.MANAGER_NOTIFY_EMAIL;

    await sendEmail({
      to: managerEmail,
      subject: "New Leave Request Submitted",
      text: `${employeeLabel} has requested ${leaveType} leave from ${startDate} to ${endDate} (${diffDays} day(s)). Please review it in the system.`,
    });

    res.status(201).json(leave);
  } catch (err) {
    console.error("Error creating leave:", err);
    res.status(500).json({ message: "Error creating leave" });
  }
});



// Employee: my requests
router.get("/my-requests", auth, async (req, res) => {
  const leaves = await LeaveRequest.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(leaves);
});

// Employee: my balance
router.get("/balance", auth, async (req, res) => {
  const user = await User.findById(req.user._id).select("leaveBalance");
  res.json(user.leaveBalance);
});

// Employee: cancel pending
// Cancel leave (employee) + notify manager
router.delete("/:id", auth, async (req, res) => {
  try {
    // find the leave belonging to this user
    const leave = await LeaveRequest.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    if (leave.status !== "pending") {
      return res
        .status(400)
        .json({ message: "Only pending requests can be cancelled" });
    }

    const start = leave.startDate.toISOString().slice(0, 10);
    const end = leave.endDate.toISOString().slice(0, 10);

    // delete the leave
    await leave.deleteOne();

    // notify manager by email
    const employeeLabel = req.user?.name || req.user?.email || "An employee";
    const managerEmail = process.env.MANAGER_NOTIFY_EMAIL;

    await sendEmail({
      to: managerEmail,
      subject: "Leave Request Cancelled",
      text: `${employeeLabel} has CANCELLED their ${leave.leaveType} leave request (${start} to ${end}).`,
    });

    res.json({ message: "Leave request cancelled" });
  } catch (err) {
    console.error("Error cancelling leave:", err);
    res.status(500).json({ message: "Error cancelling leave" });
  }
});

// Manager: pending
router.get("/pending", auth, requireManager, async (req, res) => {
  const pending = await LeaveRequest.find({ status: "pending" }).populate("userId", "name email");
  res.json(pending);
});

// Manager: all
router.get("/all", auth, requireManager, async (req, res) => {
  const all = await LeaveRequest.find().sort({ createdAt: -1 }).populate("userId", "name email");
  res.json(all);
});

// Manager: approve
// Approve leave + notify employee
router.put("/:id/approve", auth, requireManager, async (req, res) => {
  try {
    const { managerComment } = req.body;

    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      { status: "approved", managerComment },
      { new: true }
    ).populate("userId", "name email");

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    // Email to employee
    const to = leave.userId?.email;
    const name = leave.userId?.name || "Employee";

    const start = leave.startDate.toISOString().slice(0, 10);
    const end = leave.endDate.toISOString().slice(0, 10);

    await sendEmail({
      to,
      subject: "Your Leave Request Has Been Approved",
      text: `Hi ${name},

Your ${leave.leaveType} leave request from ${start} to ${end} has been APPROVED.

${managerComment ? "Manager comment: " + managerComment : ""}

– Employee Leave Management System`,
    });

    res.json(leave);
  } catch (err) {
    console.error("Error approving leave:", err);
    res.status(500).json({ message: "Error approving leave" });
  }
});


// Manager: reject
// Reject leave + notify employee
router.put("/:id/reject", auth, requireManager, async (req, res) => {
  try {
    const { managerComment } = req.body;

    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      { status: "rejected", managerComment },
      { new: true }
    ).populate("userId", "name email");

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    const to = leave.userId?.email;
    const name = leave.userId?.name || "Employee";

    const start = leave.startDate.toISOString().slice(0, 10);
    const end = leave.endDate.toISOString().slice(0, 10);

    await sendEmail({
      to,
      subject: "Your Leave Request Has Been Rejected",
      text: `Hi ${name},

Your ${leave.leaveType} leave request from ${start} to ${end} has been REJECTED.

${managerComment ? "Manager comment: " + managerComment : ""}

– Employee Leave Management System`,
    });

    res.json(leave);
  } catch (err) {
    console.error("Error rejecting leave:", err);
    res.status(500).json({ message: "Error rejecting leave" });
  }
});


// Export logged-in employee's leave requests as PDF
router.get("/export/pdf", auth, async (req, res) => {
  try {
    const leaves = await LeaveRequest.find({ userId: req.user._id }).sort({
      startDate: -1,
    });

    const doc = new PDFDocument({ margin: 40 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="my-leave-report.pdf"'
    );

    doc.pipe(res);

    doc.fontSize(18).text("My Leave Requests Report", { align: "center" });
    doc.moveDown();

    if (leaves.length === 0) {
      doc.fontSize(12).text("No leave requests found.", { align: "left" });
      doc.end();
      return;
    }

    leaves.forEach((leave, index) => {
      doc
        .fontSize(12)
        .text(
          `${index + 1}. Type: ${leave.leaveType} | ` +
            `Dates: ${leave.startDate.toISOString().slice(0, 10)} - ${leave.endDate
              .toISOString()
              .slice(0, 10)} | ` +
            `Status: ${leave.status}`
        );
      if (leave.managerComment) {
        doc.text(`   Manager Comment: ${leave.managerComment}`);
      }
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (err) {
    console.error("PDF export error:", err);
    res.status(500).json({ message: "Error generating PDF" });
  }
});

// Export all leave requests (Manager only)
router.get("/export/all/pdf", auth, requireManager, async (req, res) => {
  try {
    const leaves = await LeaveRequest.find()
      .populate("userId", "name email")
      .sort({ startDate: -1 });

    const doc = new PDFDocument({ margin: 40 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="all-leave-requests.pdf"'
    );

    doc.pipe(res);

    doc.fontSize(18).text("All Leave Requests (Manager Report)", {
      align: "center",
    });
    doc.moveDown();

    if (leaves.length === 0) {
      doc.fontSize(12).text("No leave requests found.", { align: "left" });
      doc.end();
      return;
    }

    leaves.forEach((leave, index) => {
      doc
        .fontSize(12)
        .text(
          `${index + 1}. Employee: ${leave.userId?.name || "N/A"} | ` +
            `Type: ${leave.leaveType} | ` +
            `Dates: ${leave.startDate.toISOString().slice(0, 10)} - ${leave.endDate
              .toISOString()
              .slice(0, 10)} | ` +
            `Status: ${leave.status}`
        );
      if (leave.managerComment) {
        doc.text(`   Manager Comment: ${leave.managerComment}`);
      }
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (err) {
    console.error("PDF export error:", err);
    res.status(500).json({ message: "Error generating PDF" });
  }
});

module.exports = router;
