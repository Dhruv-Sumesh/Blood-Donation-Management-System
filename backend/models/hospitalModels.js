const db = require("../config/db");

const getRequests = async (hospitalId) => {
    const [rows] = await db.promise().query(
       "SELECT r.*, u.name as bank_name FROM Blood_Request r LEFT JOIN `User` u ON r.bank_id = u.user_id WHERE r.hospital_id = ? ORDER BY r.request_date DESC",
       [hospitalId]
    );
    return rows;
};

const createRequest = async (hospitalId, bankId, bloodGrp, units, urgency) => {
    const [result] = await db.promise().query(
        "INSERT INTO Blood_Request (hospital_id, bank_id, blood_grp, units_needed, urgency_level, status, request_date) VALUES (?, ?, ?, ?, ?, 'PENDING', NOW())",
        [hospitalId, bankId, bloodGrp, units, urgency]
    );
    return result;
};

const getHospitalStats = async (hospitalId) => {
    // Aggregated stats
    const [rows] = await db.promise().query(`
        SELECT 
            COUNT(*) as total_requests,
            SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending_requests,
            SUM(CASE WHEN status IN ('DISPATCHED', 'COMPLETED') THEN 1 ELSE 0 END) as fulfilled_requests
        FROM Blood_Request
        WHERE hospital_id = ?
    `, [hospitalId]);
    return rows[0];
};

const getNearbyBanks = async () => {
    // Just return all banks for now with placeholder distance
    const [rows] = await db.promise().query(`
        SELECT b.bank_id, u.name, u.email, u.phone_no, o.latitude, o.longitude
        FROM Blood_Bank b
        JOIN \`User\` u ON b.bank_id = u.user_id
        LEFT JOIN Organization_Location o ON b.bank_id = o.organisation_id
    `);
    return rows;
};

module.exports = {
    getRequests,
    createRequest,
    getHospitalStats,
    getNearbyBanks
};