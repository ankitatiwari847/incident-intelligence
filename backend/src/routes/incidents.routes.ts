
import { Router } from "express";
import type { Request, Response } from "express";
import pool from "../db/pool";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT * FROM incidents ORDER BY created_at DESC"
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error fetching incidents:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch incidents",
    });
  }
});

export default router;
