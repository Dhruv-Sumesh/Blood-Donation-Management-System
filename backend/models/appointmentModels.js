const db = require("../config/db");

const listBloodBanksForDonor = async () => {
  const [rows] = await db.promise().query(`
    SELECT b.bank_id, u.name, u.email, u.phone_no, o.latitude, o.longitude
    FROM Blood_Bank b
    JOIN \`User\` u ON b.bank_id = u.user_id
    LEFT JOIN Organization_Location o ON b.bank_id = o.organisation_id
    ORDER BY u.name
  `);
  return rows;
};

const bankExists = async (bank_id) => {
  const [rows] = await db.promise().query("SELECT 1 FROM Blood_Bank WHERE bank_id = ?", [bank_id]);
  return rows.length > 0;
};

const createAppointment = async ({ donor_id, bank_id, appointment_date, time_slot, notes }) => {
  const [result] = await db.promise().query(
    `INSERT INTO Donation_Appointment (donor_id, bank_id, appointment_date, time_slot, status, notes)
     VALUES (?, ?, ?, ?, 'PENDING', ?)`,
    [donor_id, bank_id, appointment_date, time_slot, notes || null]
  );
  return result.insertId;
};

const listAppointmentsForDonor = async (donor_id) => {
  const [rows] = await db.promise().query(
    `SELECT a.*, u.name AS bank_name, u.phone_no AS bank_phone, u.email AS bank_email
     FROM Donation_Appointment a
     JOIN \`User\` u ON a.bank_id = u.user_id
     WHERE a.donor_id = ?
     ORDER BY a.appointment_date DESC, a.created_at DESC`,
    [donor_id]
  );
  return rows;
};

const listAppointmentsForBank = async (bank_id) => {
  const [rows] = await db.promise().query(
    `SELECT a.*, u.name AS donor_name, u.email AS donor_email, u.phone_no AS donor_phone,
            d.blood_grp
     FROM Donation_Appointment a
     JOIN \`User\` u ON a.donor_id = u.user_id
     LEFT JOIN Donor d ON d.donor_id = a.donor_id
     WHERE a.bank_id = ?
     ORDER BY a.appointment_date ASC, a.created_at DESC`,
    [bank_id]
  );
  return rows;
};

const updateAppointmentStatusByBank = async (appointment_id, bank_id, status) => {
  const [result] = await db.promise().query(
    `UPDATE Donation_Appointment SET status = ? WHERE appointment_id = ? AND bank_id = ?`,
    [status, appointment_id, bank_id]
  );
  return result.affectedRows;
};

const cancelAppointmentByDonor = async (appointment_id, donor_id) => {
  const [result] = await db.promise().query(
    `UPDATE Donation_Appointment SET status = 'CANCELLED'
     WHERE appointment_id = ? AND donor_id = ? AND status = 'PENDING'`,
    [appointment_id, donor_id]
  );
  return result.affectedRows;
};

module.exports = {
  listBloodBanksForDonor,
  bankExists,
  createAppointment,
  listAppointmentsForDonor,
  listAppointmentsForBank,
  updateAppointmentStatusByBank,
  cancelAppointmentByDonor,
};
