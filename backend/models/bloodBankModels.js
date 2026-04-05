// Check donor exists
const checkDonorExists = async (conn, donor_id) => {
  const [rows] = await conn.query(
    "SELECT 1 FROM Donor WHERE donor_id = ?",
    [donor_id]
  );
  return rows.length > 0;
};

// Insert donation (supports schemas without AUTO_INCREMENT on donation_id)
const insertDonation = async (conn, { donor_id, units_donated, bank_id }) => {
  const [maxRows] = await conn.query(
    "SELECT COALESCE(MAX(donation_id), 0) AS m FROM Donation FOR UPDATE"
  );
  const nextId = Number(maxRows[0].m) + 1;

  await conn.query(
    `INSERT INTO Donation (donation_id, donor_id, units_donated, donation_date, bank_id)
     VALUES (?, ?, ?, CURDATE(), ?)`,
    [nextId, donor_id, units_donated, bank_id]
  );

  return nextId;
};

// MAX + 1 + LOCK
const insertBloodStockWithLock = async (
  conn,
  { bank_id, blood_grp, units_available, donation_id }
) => {

  const [rows] = await conn.query(
    `SELECT COALESCE(MAX(stock_id), 0) AS max_id
     FROM Blood_Stock
     WHERE bank_id = ?
     FOR UPDATE`,
    [bank_id]
  );

  const nextStockId = rows[0].max_id + 1;

  await conn.query(
    `INSERT INTO Blood_Stock
     (stock_id, bank_id, blood_grp, units, collection_dt, donation_id)
     VALUES (?, ?, ?, ?, CURDATE(), ?)`,
    [nextStockId, bank_id, blood_grp, units_available, donation_id]
  );
};

const getInventory = async (db, bankId) => {
  const [rows] = await db.promise().query(
    "SELECT blood_grp, SUM(units) as total_units FROM Blood_Stock WHERE bank_id = ? GROUP BY blood_grp",
    [bankId]
  );
  return rows;
};

const getIncomingRequests = async (db, bankId) => {
  const [rows] = await db.promise().query(
    "SELECT r.*, u.name as hospital_name FROM Blood_Request r JOIN `User` u ON r.hospital_id = u.user_id WHERE r.bank_id = ? ORDER BY r.request_date DESC",
    [bankId]
  );
  return rows;
};

const updateRequestStatus = async (db, requestId, bankId, newStatus) => {
  const [result] = await db.promise().query(
    "UPDATE Blood_Request SET status = ? WHERE request_id = ? AND bank_id = ?",
    [newStatus, requestId, bankId]
  );
  return result;
};

const getDashboardStats = async (db, bankId) => {
  const [stock] = await db.promise().query("SELECT SUM(units) as total_units FROM Blood_Stock WHERE bank_id = ?", [bankId]);
  const [reqs] = await db.promise().query(`
    SELECT 
      SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending_requests,
      SUM(CASE WHEN status = 'DISPATCHED' THEN 1 ELSE 0 END) as dispatched_today
    FROM Blood_Request WHERE bank_id = ?
  `, [bankId]);
  
  return {
    total_units: stock[0].total_units || 0,
    pending_requests: reqs[0].pending_requests || 0,
    dispatched_today: reqs[0].dispatched_today || 0
  };
};

module.exports = {
  checkDonorExists,
  insertDonation,
  insertBloodStockWithLock,
  getInventory,
  getIncomingRequests,
  updateRequestStatus,
  getDashboardStats
};