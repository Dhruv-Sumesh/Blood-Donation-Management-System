const db = require("../config/db");

const countUsersByType = async () => {
  const [rows] = await db.promise().query(
    "SELECT user_type, COUNT(*) AS cnt FROM `User` GROUP BY user_type"
  );
  return rows;
};

const listAllUsers = async () => {
  const [rows] = await db.promise().query(
    "SELECT user_id, name, email, phone_no, user_type, created_dt FROM `User` ORDER BY created_dt DESC"
  );
  return rows;
};

const listHospitalsAdmin = async () => {
  const [rows] = await db.promise().query(`
    SELECT h.hospital_id, u.name, u.email, u.phone_no, o.latitude, o.longitude
    FROM Hospital h
    JOIN \`User\` u ON h.hospital_id = u.user_id
    LEFT JOIN Organization_Location o ON h.hospital_id = o.organisation_id
    ORDER BY u.name
  `);
  return rows;
};

const listBloodBanksAdmin = async () => {
  const base = `
    SELECT b.bank_id, u.name, u.email, u.phone_no, o.latitude, o.longitude
    FROM Blood_Bank b
    JOIN \`User\` u ON b.bank_id = u.user_id
    LEFT JOIN Organization_Location o ON b.bank_id = o.organisation_id
    ORDER BY u.name
  `;
  try {
    const [rows] = await db.promise().query(`
      SELECT b.bank_id, u.name, u.email, u.phone_no, o.latitude, o.longitude,
             (SELECT COALESCE(SUM(s.units), 0) FROM Blood_Stock s WHERE s.bank_id = b.bank_id) AS total_units
      FROM Blood_Bank b
      JOIN \`User\` u ON b.bank_id = u.user_id
      LEFT JOIN Organization_Location o ON b.bank_id = o.organisation_id
      ORDER BY u.name
    `);
    return rows;
  } catch {
    const [rows] = await db.promise().query(base);
    return rows.map((r) => ({ ...r, total_units: 0 }));
  }
};

const sumTotalStockUnits = async () => {
  try {
    const [rows] = await db.promise().query(
      "SELECT COALESCE(SUM(units), 0) AS total FROM Blood_Stock"
    );
    return Number(rows[0]?.total || 0);
  } catch {
    return null;
  }
};

module.exports = {
  countUsersByType,
  listAllUsers,
  listHospitalsAdmin,
  listBloodBanksAdmin,
  sumTotalStockUnits,
};
