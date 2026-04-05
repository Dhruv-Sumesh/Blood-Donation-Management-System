const {
  countUsersByType,
  listAllUsers,
  listHospitalsAdmin,
  listBloodBanksAdmin,
  sumTotalStockUnits,
} = require("../models/adminModels");

const overviewRoute = async (req, res) => {
  try {
    const rows = await countUsersByType();
    const counts = { donor: 0, hospital: 0, blood_bank: 0, admin: 0 };
    for (const r of rows) {
      if (r.user_type in counts) counts[r.user_type] = r.cnt;
    }
    const total_users = Object.values(counts).reduce((a, b) => a + b, 0);
    const total_stock = await sumTotalStockUnits();

    res.json({
      success: true,
      overview: {
        total_users,
        donors: counts.donor,
        hospitals: counts.hospital,
        blood_banks: counts.blood_bank,
        admins: counts.admin,
        total_stock_units: total_stock,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const usersRoute = async (req, res) => {
  try {
    const users = await listAllUsers();
    res.json({ success: true, users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const hospitalsRoute = async (req, res) => {
  try {
    const hospitals = await listHospitalsAdmin();
    res.json({ success: true, hospitals });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const bloodBanksRoute = async (req, res) => {
  try {
    const blood_banks = await listBloodBanksAdmin();
    res.json({ success: true, blood_banks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  overviewRoute,
  usersRoute,
  hospitalsRoute,
  bloodBanksRoute,
};
