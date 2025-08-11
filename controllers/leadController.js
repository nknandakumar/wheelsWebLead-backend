import pool from "../db.js";

export const createLead = async (req, res) => {
	try {
		const data = req.body;
		const result = await pool.query(
			`INSERT INTO leads (data) VALUES ($1) RETURNING *`,
			[data]
		);
		res.json(result.rows[0]);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

export const getLeads = async (req, res) => {
	try {
		const result = await pool.query(`
      SELECT 
        id,
        data,
        data->>'loan_id' as lead_id,
        data->>'name' as name,
        data->>'stage' as stage,
        data->>'type' as type,
        data->>'source' as source,
        data->>'mobile_no' as mobile_no,
        data->>'email' as email,
        data->>'loan_amount' as loan_amount,
        data->>'vehicle_variant' as vehicle_variant,
        data->>'rc_no' as rc_no,
        data->>'date_time' as date_time
      FROM leads ORDER BY id DESC
    `);
		res.json(result.rows);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

export const getLeadById = async (req, res) => {
	try {
		const result = await pool.query("SELECT * FROM leads WHERE id=$1", [
			req.params.id,
		]);
		res.json(result.rows[0]);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
