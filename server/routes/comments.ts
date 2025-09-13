import express from "express";
import pool from "../db.js";

const router = express.Router();

// POST /api/comments - Add a comment
router.post("/", async (req, res) => {
  const { idea_id, text, created_by, type } = req.body;
  try {
    await pool.query(
      `CALL ipms.add_comment($1, $2, $3, $4)`,
      [idea_id, text, created_by, type]
    );
    res.status(201).json({ message: "Comment added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to add comment" });
  }
});

export default router;
