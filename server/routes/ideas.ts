import express from "express";
import pool from "../db.js";
const router = express.Router();
//User Api
router.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM ipms.users where isactive = true");
 
    const users = result.rows.map((u, index) => ({
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name || "user"}`,
      department: u.department,
      email: u.email,
      id: u.id, // you can also use u.id directly
      isActive: u.isactive,
      name: u.name,
      role: u.role,
      userId: u.userid,
    }));
 
    res.json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/users/:userId - Fetch a user by userId
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  console.log('UserId:', userId); // Debug log	
  try {
    const result = await pool.query("SELECT * FROM ipms.users WHERE userid = $1", [userId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    const u = result.rows[0];
    const user = {
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name || "user"}`,
      department: u.department,
      email: u.email,
      id: u.id,
      isActive: u.isactive,
      name: u.name,
      role: u.role,
      userId: u.userid,
    };
    res.json(user);
  } catch (err) {
    console.error("Error fetching user by userId:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/ideas/submit-pmo - Submit idea for PMO review using stored procedure
router.post("/submit-pmo", async (req, res) => {
	const { interaction_id } = req.body;
	try {
		await pool.query(
			`SELECT ipms.submit_idea_to_pmo($1)`,
			[interaction_id]
		);
		res.json({ success: true });
	} catch (error) {
		console.error("Error submitting idea to PMO:", error);
		res.status(500).json({ error: "Failed to submit idea to PMO", details: error.message });
	}
});
// POST /api/ideas/sam - Create idea for SAM using stored procedure
router.post("/sam", async (req, res) => {
	const {
		title,
		benefit_description,
		roi,
		roi_of_idea,
		interaction_id,
		partner_name,
		created_by,
		expected_end_date,
		category,
		status,
		current_stage,
		approach_note
	} = req.body;
	let assignedToPMO = null;
	// Assign PMO if status is 'Approach Notes Awaited'
	if ((status || 'Ideas in Conceptualization') === 'Approach Notes Awaited') {
		try {
			const pmoRes = await pool.query("SELECT id FROM ipms.users WHERE role = 'Business PMO'");
			if (pmoRes.rows.length > 0) {
				// Randomly select a PMO from all available
				const randomIndex = Math.floor(Math.random() * pmoRes.rows.length);
				assignedToPMO = pmoRes.rows[randomIndex].id;
			}
		} catch (err) {
			console.error('Error auto-assigning PMO:', err);
		}
	}
	try {
		const result = await pool.query(
			`INSERT INTO ipms.ideas 
			(title, benefit_description, roi, roi_of_idea, interaction_id, partner_name, created_by, expected_end_date, category, status, current_stage, approach_note, assigned_to_pmo)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
			RETURNING *`,
			[
				title,
				benefit_description,
				roi,
				roi_of_idea,
				interaction_id,
				partner_name,
				created_by,
				expected_end_date,
				category,
				status || 'Ideas in Conceptualization',
				current_stage || 'Idea Creation',
				approach_note,
				assignedToPMO
			]
		);
		res.json(result.rows[0]);
	} catch (error) {
		console.error("Error creating SAM idea:", error);
		res.status(500).json({ error: "Failed to save idea", details: error.message });
	}
});


// Removed duplicate router declaration
// POST /api/ideas/sam - Create idea for SAM using stored procedure
router.post("/sam", async (req, res) => {
	const {
		title,
		benefit_description,
		interaction_id,
		partner_name,
		created_by,
		expected_end_date,
		category,
		status,
		current_stage,
		approach_note
	} = req.body;
	try {
		await pool.query(
			`SELECT ipms.create_idea_sam($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
			[
				title,
				benefit_description,
				interaction_id,
				partner_name,
				created_by,
				expected_end_date,
				category,
				status || 'Ideas in Conceptualization',
				current_stage || 'Idea Creation',
				approach_note
			]
		);
		res.json({ success: true });
	} catch (error) {
		console.error("Error creating SAM idea:", error);
		res.status(500).json({ error: "Failed to save idea", details: error.message });
	}
});

// POST /api/ideas/submit-pmo - Submit idea for PMO review using stored procedure
router.post("/submit-pmo", async (req, res) => {
	const { interaction_id } = req.body;
	try {
		await pool.query(
			`SELECT ipms.submit_idea_to_pmo($1)`,
			[interaction_id]
		);
		res.json({ success: true });
	} catch (error) {
		console.error("Error submitting idea to PMO:", error);
		res.status(500).json({ error: "Failed to submit idea to PMO", details: error.message });
	}
});

// PUT /api/ideas/:interaction_id - Update idea by interaction_id
router.put('/:interaction_id', async (req, res) => {
	console.log('PUT /api/ideas/:interaction_id body:', req.body);
	const { interaction_id } = req.params;
	const {
		title,
		benefit_description,
		roi,
		roi_of_idea,
		special_notes,
		freeze_point,
		partner_name,
		created_by,
		expected_date_of_delivery,
		expected_end_date,
		category,
		status,
		current_stage,
		assigned_to_pmo,
		approach_note,
		stageHistory // expects an object: { [stageName]: { startDate, endDate } }
	} = req.body;

	let assignedToPMO = assigned_to_pmo;
	let parsedApproachNote = approach_note;
    if (typeof approach_note === "string") {
        try {
            parsedApproachNote = JSON.parse(approach_note);
        } catch (e) {
            // fallback: keep as string or handle error
        }
    }
	const client = await pool.connect();
	// If status is 'Approach Notes Awaited' and not already assigned, pick any PMO
	if (status === 'Approach Notes Awaited' && !assignedToPMO) {
		// Find any user with role 'Business PMO' from users table
		const pmoRes = await client.query("SELECT id FROM ipms.users WHERE role = 'Business PMO' LIMIT 1");
		if (pmoRes.rows.length > 0) {
			assignedToPMO = pmoRes.rows[0].id;
		}
	}
	try {
		await client.query('BEGIN');
		// Update main idea
		// Prepare workflow timeline columns for update if stageHistory is present
		let workflowCols = '';
		let workflowVals = [];
		if (stageHistory && typeof stageHistory === 'object') {
			const stageMap = {
				'Idea Creation': 'idea_creation',
				'Review & Approach Note Creation': 'approach_notes',
				'Approach Notes Awaited': 'approach_notes',
				'Approval Pending': 'approval_pending',
				'Conceptualization Completed': 'conceptualization_completed',
				'Rework Required': 'rework_required',
			};
			for (const [stage, datesRaw] of Object.entries(stageHistory)) {
				const dates = datesRaw as any;
				const colPrefix = stageMap[stage];
				if (colPrefix) {
					if (dates.startDate) {
						workflowCols += `, ${colPrefix}_start = $${16 + workflowVals.length + 1}`;
						workflowVals.push(dates.startDate);
					}
					if (dates.endDate) {
						workflowCols += `, ${colPrefix}_end = $${16 + workflowVals.length + 1}`;
						workflowVals.push(dates.endDate);
					}
				}
			}
		}
		// Fetch the current status before update
		const currentStatusRes = await client.query(
			'SELECT id, status FROM ipms.ideas WHERE interaction_id = $1',
			[interaction_id]
		);
		const ideaId = currentStatusRes.rows[0]?.id;
		const oldStatus = currentStatusRes.rows[0]?.status;

		const result = await client.query(
			`UPDATE ipms.ideas SET
				title = COALESCE($1, title),
				benefit_description = COALESCE($2, benefit_description),
				roi = COALESCE($3, roi),
				roi_of_idea = COALESCE($4, roi_of_idea),
				special_notes = COALESCE($5, special_notes),
				freeze_point = COALESCE($6, freeze_point),
				partner_name = COALESCE($7, partner_name),
				created_by = COALESCE($8, created_by),
				expected_date_of_delivery = COALESCE($9, expected_date_of_delivery),
				expected_end_date = COALESCE($10, expected_end_date),
				category = COALESCE($11, category),
				status = COALESCE($12, status),
				current_stage = COALESCE($13, current_stage),
				assigned_to_pmo = COALESCE($14, assigned_to_pmo),
				approach_note = COALESCE($15, approach_note)
				${workflowCols}
			WHERE interaction_id = $${16 + workflowVals.length + 1}::varchar
			RETURNING *`,
			[
				title,
				benefit_description,
				roi,
				roi_of_idea,
				special_notes,
				freeze_point,
				partner_name,
				created_by,
				expected_date_of_delivery,
				expected_end_date,
				category,
				status,
				current_stage,
				assigned_to_pmo,
				parsedApproachNote,
				...workflowVals,
				interaction_id
			]
		);
		if (result.rows.length === 0) {
			await client.query('ROLLBACK');
			return res.status(404).json({ error: 'Idea not found' });
		}
		// Insert into status history if status changed
		if (ideaId && status && status !== oldStatus) {
			await client.query(
				`INSERT INTO ipms.idea_status_history (idea_id, status, changed_by, notes)
				 VALUES ($1, $2, $3, $4)`,
				[ideaId, status, created_by || 'system', `Status changed from ${oldStatus} to ${status}`]
			);
		}
		const ideaIdNew = result.rows[0].id;
		// Upsert stage history if provided
		if (stageHistory && typeof stageHistory === 'object') {
			for (const [stageName, datesRaw] of Object.entries(stageHistory)) {
				const dates = datesRaw as any;
				// Try to update, if not exists then insert
				const updateRes = await client.query(
					`UPDATE ipms.stage_history SET start_date = $1, end_date = $2 WHERE idea_id = $3 AND stage_name = $4`,
					[dates.startDate, dates.endDate, ideaId, stageName]
				);
				if (updateRes.rowCount === 0) {
					await client.query(
						`INSERT INTO ipms.stage_history (idea_id, stage_name, start_date, end_date) VALUES ($1, $2, $3, $4)`,
						[ideaId, stageName, dates.startDate, dates.endDate]
					);
				}
			}
		}
		await client.query('COMMIT');
		res.json(result.rows[0]);
	} catch (error) {
		await client.query('ROLLBACK');
		console.error(error);
		res.status(500).json({ error: 'Failed to update idea' });
	} finally {
		client.release();
	}
});


// GET /api/ideas - Fetch all ideas from Postgres
router.get("/", async (_req, res) => {
	try {
		const { created_by, assigned_to_pmo, team_id } = _req.query;
		let query = "SELECT * FROM ipms.ideas";
		let where = [];
		let params = [];
		if (created_by) {
			where.push("created_by = $" + (params.length + 1));
			params.push(created_by);
		}
		if (assigned_to_pmo) {
			where.push("assigned_to_pmo = $" + (params.length + 1));
			params.push(assigned_to_pmo);
		}
		if (team_id) {
			where.push("team_id = $" + (params.length + 1));
			params.push(team_id);
		}
		if (where.length > 0) {
			query += " WHERE " + where.join(" AND ");
		}
		query += " ORDER BY created_by DESC";
		const result = await pool.query(query, params);
		res.json(result.rows);
	} catch (error) {
		console.error('Error in GET /api/ideas:', error);
		res.status(500).json({ error: "Failed to fetch ideas", details: error.message });
	}
});


// POST /api/ideas - Save idea to Postgres using stored procedure
router.post("/", async (req, res) => {
	console.log('POST /api/ideas body:', req.body);
	// Strictly validate required fields as per db-schema
	const requiredFields = [
		"title",
		"created_by",
		"interaction_id"
	];
	for (const field of requiredFields) {
		if (!req.body[field]) {
			console.error(`Missing required field: ${field}`);
			return res.status(400).json({ error: `Missing required field: ${field}` });
		}
	}

	// Prepare values for db insert
	let {
		title,
		benefit_description,
		detailed_description,
		special_notes,
		freeze_point,
		interaction_id,
		partner_name,
		created_by,
		expected_date_of_delivery,
		expected_end_date,
		category,
		status,
		current_stage,
		assigned_to_pmo,
		approach_note,
		team_id,
	} = req.body;
	const roi = benefit_description;
	const roi_of_idea = detailed_description;
 

	// If idea is being created by a SAM, store with status 'Ideas in Conceptualization' and no PMO assigned
	// If status is 'Approach Notes Awaited', update status and assign to a PMO
	if (status === 'Ideas in Conceptualization') {
		assigned_to_pmo = null;
	} else if (status === 'Approach Notes Awaited' && !assigned_to_pmo) {
		try {
			const pmoRes = await pool.query("SELECT id FROM ipms.users WHERE role = 'Business PMO'");
			if (pmoRes.rows.length > 0) {
				// Random assignment
				const randomIndex = Math.floor(Math.random() * pmoRes.rows.length);
				assigned_to_pmo = pmoRes.rows[randomIndex].id;
			}
		} catch (err) {
			console.error('Error auto-assigning PMO:', err);
		}
	}

	try {
		const insertResult = await pool.query(
			`INSERT INTO ipms.ideas 
			(title, benefit_description, roi, roi_of_idea, special_notes, freeze_point, interaction_id, partner_name, created_by, expected_date_of_delivery, expected_end_date, category, status, current_stage, assigned_to_pmo, approach_note, team_id)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
			RETURNING *`,
			[
				title,
				benefit_description,
				roi,
				roi_of_idea,
				special_notes,
				freeze_point,
				interaction_id,
				partner_name,
				created_by,
				expected_date_of_delivery,
				expected_end_date,
				category,
				status,
				current_stage,
				assigned_to_pmo,
				approach_note,
				team_id,
			]
		);
		res.json(insertResult.rows[0]);
	} catch (error) {
		console.error("Error saving idea:", error);
		// Log full error details for debugging
		res.status(500).json({ error: "Failed to save idea", details: error.message });
	}
});

export default router;