import express from "express";
import pool from "../db.js";

const router = express.Router();

// POST /api/approval-history - Add an approval history record
router.post("/", async (req, res) => {
  const { idea_id, action, comment, created_by, approach_note_version } = req.body;
  try {
    await pool.query(
      `CALL ipms.add_approval_history($1, $2, $3, $4, $5)`,
      [idea_id, action, comment, created_by, approach_note_version]
    );
    res.status(201).json({ message: "Approval history added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add approval history" });
  }
});

export default router;
