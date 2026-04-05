const bcrypt = require("bcrypt");
const { getProfile } = require("../models/profileModels");
const {
  findUserByIdentifier,
  emailTakenByOtherUser,
  updateUserAccount,
  updateUserPasswordHash,
} = require("../models/userModels");

const getAccount = async (req, res) => {
  try {
    const profile = await getProfile(req.user.user_id);
    if (!profile) {
      return res.status(404).json({ message: "User not found", success: false });
    }
    res.json({ success: true, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

const updateAccount = async (req, res) => {
  try {
    const user_id = req.user.user_id;
    const { name, email, phone_no, current_password, new_password } = req.body;

    if (!name || !email || !phone_no) {
      return res.status(400).json({
        message: "Name, email, and phone number are required",
        success: false,
      });
    }

    if (await emailTakenByOtherUser(email, user_id)) {
      return res.status(400).json({ message: "That email is already in use", success: false });
    }

    const user = await findUserByIdentifier(user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found", success: false });
    }

    const wantsNewPassword =
      typeof new_password === "string" && new_password.trim().length > 0;

    if (wantsNewPassword) {
      if (!current_password) {
        return res.status(400).json({
          message: "Enter your current password to set a new one",
          success: false,
        });
      }
      const match = await bcrypt.compare(current_password, user.password_hash);
      if (!match) {
        return res.status(400).json({ message: "Current password is incorrect", success: false });
      }
      const password_hash = await bcrypt.hash(new_password.trim(), 10);
      await updateUserPasswordHash(user_id, password_hash);
    }

    await updateUserAccount(user_id, { name, email, phone_no });

    const profile = await getProfile(user_id);
    res.json({ message: "Profile saved", success: true, profile });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Email already exists", success: false });
    }
    console.error(err);
    res.status(500).json({ message: "Server error", success: false });
  }
};

module.exports = { getAccount, updateAccount };
