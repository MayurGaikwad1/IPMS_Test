import express from "express";
import pool from "../db.js";

const router = express.Router();

// POST /api/stage-history - Add a stage history record
router.post("/", async (req, res) => {
  const { idea_id, stage_name, start_date, end_date } = req.body;
  try {
    await pool.query(
      `CALL ipms.add_stage_history($1, $2, $3, $4)`,
      [idea_id, stage_name, start_date, end_date]
    );
    res.status(201).json({ message: "Stage history added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add stage history" });
  }
});

export default router;
