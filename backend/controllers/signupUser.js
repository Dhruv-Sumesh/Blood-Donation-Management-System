const db = require("../config/db");
const { createUser } = require("../models/userModels");
const {
  insertDonor,
  insertHospital,
  insertBloodBank,
} = require("../models/profileSetupModels");

const signupUser = async (req, res) => {
  console.log(req.body);
  try {
    const body = req.body;
    const { name, email, phone_no, password, user_type } = body;

    if (!name || !email || !password || !user_type) {
      return res.status(400).json({ message: "Missing required fields", success: false });
    }
    if (!phone_no || String(phone_no).trim() === "") {
      return res.status(400).json({ message: "Phone number is required", success: false });
    }

    if (user_type === "donor") {
      if (!body.blood_grp) {
        return res.status(400).json({ message: "Blood group is required for donors", success: false });
      }
      if (!body.dob) {
        return res.status(400).json({ message: "Date of birth is required for donors", success: false });
      }
    } else if (user_type === "hospital" || user_type === "blood_bank") {
      const lat = body.latitude;
      const lng = body.longitude;
      if (lat === undefined || lat === "" || lng === undefined || lng === "") {
        return res.status(400).json({
          message: "Latitude and longitude are required for hospitals and blood banks",
          success: false,
        });
      }
      const la = parseFloat(lat);
      const lo = parseFloat(lng);
      if (Number.isNaN(la) || Number.isNaN(lo)) {
        return res.status(400).json({ message: "Invalid coordinates", success: false });
      }
    } else if (user_type !== "admin") {
      return res.status(400).json({ message: "Invalid account type", success: false });
    }

    const user_id = await createUser({
      name,
      email,
      phone_no,
      password,
      user_type,
    });

    try {
      if (user_type === "donor") {
        await insertDonor({
          user_id,
          blood_grp: body.blood_grp,
          dob: body.dob,
        });
      } else if (user_type === "hospital") {
        await insertHospital({
          user_id,
          latitude: parseFloat(body.latitude),
          longitude: parseFloat(body.longitude),
        });
      } else if (user_type === "blood_bank") {
        await insertBloodBank({
          user_id,
          latitude: parseFloat(body.latitude),
          longitude: parseFloat(body.longitude),
        });
      }
    } catch (profileErr) {
      await db.promise().query("DELETE FROM `User` WHERE user_id = ?", [user_id]);
      console.log("SIGNUP PROFILE ERROR:", profileErr);
      if (profileErr.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          message: "Could not register: duplicate data (e.g. location already used)",
          success: false,
        });
      }
      return res.status(400).json({
        message: profileErr.message || "Could not complete profile for this account type",
        success: false,
      });
    }

    res.status(201).json({
      message: "User registered successfully",
      success: true,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        message: "Email already exists",
        success: false,
      });
    }
    console.log("SIGNUP ERROR:", error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

module.exports = signupUser;
