const express = require("express");
const db = require("../db/database");
const auth = require("../middleware/auth");
const { z } = require("zod");
const validate = require("../middleware/validate");

const router = express.Router();
router.use(auth);

// GET all service requests for user
router.get("/", (req, res) => {
  const requests = db.prepare(`
    SELECT sr.*, t.name as technician_name, t.email as technician_email, t.phone as technician_phone, t.specialization
    FROM service_requests sr
    LEFT JOIN technicians t ON sr.technician_id = t.id
    WHERE sr.user_id=? 
    ORDER BY sr.created_at DESC
  `).all(req.user.id);
  res.json(requests);
});

// POST create new service request
router.post("/", validate(z.object({
  type: z.string().min(2).max(80),
  description: z.string().max(1000).optional().default("")
})), (req, res) => {
  const number = "SR-" + Date.now();
  const r = db.prepare(`INSERT INTO service_requests(user_id,request_number,type,description,status,current_step) VALUES(?,?,?,?,?,?)`)
    .run(req.user.id, number, req.body.type, req.body.description, "SUBMITTED", 1);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`)
    .run(req.user.id, "SERVICE_REQUEST_CREATED", JSON.stringify({ number }));
  res.status(201).json({ id: r.lastInsertRowid, requestNumber: number, status: "SUBMITTED", currentStep: 1 });
});

// POST cancel a service request
router.post("/:id/cancel", (req, res) => {
  const requestId = parseInt(req.params.id, 10);
  if (isNaN(requestId)) return res.status(400).json({ error: "Invalid request ID" });
  
  const item = db.prepare(`SELECT * FROM service_requests WHERE id=? AND user_id=?`)
    .get(requestId, req.user.id);
  if (!item) return res.status(404).json({ error: "Request not found" });
  if (item.status === "COMPLETED" || item.status === "CANCELLED") {
    return res.status(400).json({ error: "Cannot cancel a " + item.status.toLowerCase() + " request" });
  }
  db.prepare(`UPDATE service_requests SET status=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .run("CANCELLED", requestId);
  db.prepare(`INSERT INTO audit_logs(user_id,action,metadata) VALUES(?,?,?)`)
    .run(req.user.id, "SERVICE_REQUEST_CANCELLED", JSON.stringify({ requestNumber: item.request_number }));
  res.json({ id: item.id, requestNumber: item.request_number, status: "CANCELLED" });
});

// GET track specific service request
router.get("/:id/track", (req, res) => {
  const item = db.prepare(`SELECT * FROM service_requests WHERE id=? AND user_id=?`)
    .get(req.params.id, req.user.id);
  if (!item) return res.status(404).json({ error: "Request not found" });
  res.json({
    ...item,
    steps: [
      { step: 1, label: "Submitted" },
      { step: 2, label: "Assigned" },
      { step: 3, label: "Technician On The Way" },
      { step: 4, label: "Work Completed" }
    ]
  });
});

module.exports = router;
