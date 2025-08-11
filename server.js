import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

import leadsRoutes from "./routes/leads.js";
import disbursementRoutes from "./routes/disbursements.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Test database connection before starting server
async function testDatabaseConnection() {
	try {
		// Check if we have database credentials
		if (!process.env.DB_USER || !process.env.DB_HOST || !process.env.DB_NAME) {
			console.warn(
				"⚠️  No database credentials found, skipping connection test"
			);
			return false;
		}

		// Try to connect to the database
		await pool.connect();
		console.log("✅ Database connection test successful");
		return true;
	} catch (err) {
		console.error("❌ Database connection test failed:", err.message);
		console.error("Please check your database credentials in the .env file");

		// In development mode, allow server to start without database
		if (process.env.NODE_ENV === "development") {
			console.warn(
				"⚠️  Continuing in development mode without database connection"
			);
			return false;
		}
		process.exit(1);
	}
}

// Health endpoint
app.get("/", async (req, res) => {
	try {
		// Check if we have database credentials
		if (!process.env.DB_USER || !process.env.DB_HOST || !process.env.DB_NAME) {
			res.json({
				ok: true,
				env: process.env.NODE_ENV || "dev",
				database: "no_credentials",
				message: "Running in development mode without database",
			});
			return;
		}

		// Check if client is already connected
		if (pool.connection) {
			res.json({
				ok: true,
				env: process.env.NODE_ENV || "dev",
				database: "connected",
			});
		} else {
			res.json({
				ok: true,
				env: process.env.NODE_ENV || "dev",
				database: "disconnected",
				message: "Client not connected",
			});
		}
	} catch (err) {
		res.json({
			ok: true,
			env: process.env.NODE_ENV || "dev",
			database: "disconnected",
			error: err.message,
		});
	}
});

app.use("/api/leads", leadsRoutes);
app.use("/api/disbursements", disbursementRoutes);

const PORT = process.env.PORT || 5000;

// Start server only after database connection test
async function startServer() {
	try {
		const dbConnected = await testDatabaseConnection();
		if (dbConnected) {
			console.log("✅ Starting server with database connection");
		} else {
			console.log(
				"⚠️  Starting server without database connection (development mode)"
			);
		}

		app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
	} catch (err) {
		console.error("❌ Failed to start server:", err.message);
		process.exit(1);
	}
}

startServer();
