import pool from "../db.js";

export const createDisbursement = async (req, res) => {
	try {
		const data = req.body;
		const result = await pool.query(
			`INSERT INTO disbursements (data) VALUES ($1) RETURNING *`,
			[data]
		);
		res.json(result.rows[0]);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

export const getDisbursements = async (req, res) => {
	try {
		const result = await pool.query(`
      SELECT 
        id,
        data,
        -- Basic Information (8 fields)
        data->>'loan_id' as loan_id,
        data->>'source' as source,
        data->>'stage' as stage,
        data->>'type' as type,
        data->>'name' as name,
        data->>'gender' as gender,
        data->>'customer_profile' as customer_profile,
        
        -- Contact & DSA Information (4 fields)
        data->>'pan_no' as pan_no,
        data->>'mobile_no' as mobile_no,
        data->>'email_id' as email_id,
        data->>'dsa' as dsa,
        
        -- Vehicle Information (5 fields)
        data->>'rc_no' as rc_no,
        data->>'vehicle_variant' as vehicle_variant,
        data->>'mfg_year' as mfg_year,
        data->>'o_s_no' as o_s_no,
        data->>'vehicle_owner_contact_no' as vehicle_owner_contact_no,
        
        -- Bank & Finance Details (3 fields)
        data->>'bank_finance' as bank_finance,
        data->>'bank_finance_branch' as bank_finance_branch,
        data->>'login_executive_name' as login_executive_name,
        
        -- Dealer Information (2 fields)
        data->>'case_dealer' as case_dealer,
        data->>'dealer_mob' as dealer_mob,
        
        -- Loan Details (8 fields)
        data->>'remarks' as remarks,
        data->>'total_loan_amount' as total_loan_amount,
        data->>'pf_charges_percent' as pf_charges_percent,
        data->>'documentation_charges' as documentation_charges,
        data->>'loan_insurance_charges' as loan_insurance_charges,
        data->>'other_charges' as other_charges,
        data->>'rto_charges' as rto_charges,
        data->>'net_loan_amount' as net_loan_amount,
        
        -- Financial Terms (3 fields)
        data->>'tenure' as tenure,
        data->>'irr' as irr,
        data->>'emi_amount' as emi_amount,
        
        -- Transaction & Status (7 fields)
        data->>'emi_date' as emi_date,
        data->>'transaction_1' as transaction_1,
        data->>'transaction_2' as transaction_2,
        data->>'remarks_for_hold' as remarks_for_hold,
        data->>'utr' as utr,
        data->>'rc_card_status' as rc_card_status,
        
        -- Legacy fields for backward compatibility
        data->>'disbursement_id' as disbursement_id,
        data->>'disbursement_amount' as disbursement_amount,
        data->>'disbursement_type' as disbursement_type,
        data->>'disbursement_method' as disbursement_method,
        data->>'bank_name' as bank_name,
        data->>'account_number' as account_number,
        data->>'ifsc_code' as ifsc_code,
        data->>'vehicle_details' as vehicle_details,
        data->>'rc_number' as rc_number,
        data->>'insurance_details' as insurance_details,
        data->>'documents_submitted' as documents_submitted,
        data->>'pending_documents' as pending_documents,
        data->>'verification_status' as verification_status,
        data->>'executive_name' as executive_name,
        data->>'branch_name' as branch_name,
        data->>'date_time' as date_time,
        data->>'lead_id' as lead_id,
        data->>'customer_name' as customer_name
      FROM disbursements ORDER BY id DESC
    `);

		// Add debugging to see what's being returned
		console.log("Disbursements fetched:", result.rows.length);
		if (result.rows.length > 0) {
			console.log("Sample disbursement data:", {
				id: result.rows[0].id,
				loan_id: result.rows[0].loan_id,
				name: result.rows[0].name,
				stage: result.rows[0].stage,
				data_keys: result.rows[0].data ? Object.keys(result.rows[0].data) : [],
			});
		}

		res.json(result.rows);
	} catch (err) {
		console.error("Error fetching disbursements:", err);
		res.status(500).json({ error: err.message });
	}
};

export const getDisbursementById = async (req, res) => {
	try {
		const result = await pool.query("SELECT * FROM disbursements WHERE id=$1", [
			req.params.id,
		]);
		res.json(result.rows[0]);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
