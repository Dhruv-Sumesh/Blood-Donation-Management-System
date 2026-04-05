const db = require("../config/db");
const bcrypt = require("bcrypt");

// 🔹 Generate User ID (USR + timestamp)
const generateUserId = (user_type) => {
  let prefix = "";

  switch (user_type) {
    case "donor":
      prefix = "DNR";
      break;
    case "hospital":
      prefix = "HSP";
      break;
    case "blood_bank":
      prefix = "BNK";
      break;
      case "admin":
        prefix="ADM";
  }

  return prefix + Date.now().toString().slice(-6); // Example: HSP839201 , ensures uniqueness
};

// 🔹 Find user by email OR user_id
const findUserByIdentifier = async (identifier) => {
  const [rows]=await db.promise().query(
    "select * from \`User\` where user_id=? or email=?",[identifier,identifier]
  )
  return rows[0];
};

// 🔹 Create new user — returns new user_id
const createUser = async ({ name, email, phone_no, password, user_type }) => {
  const user_id = generateUserId(user_type);
  const password_hash = await bcrypt.hash(password, 10);

  await db.promise().query(
    "insert into `User` (user_id,name,email,phone_no,password_hash,user_type,created_dt) values(?,?,?,?,?,?,CURDATE())",
    [user_id, name, email, phone_no, password_hash, user_type]
  );
  return user_id;
};

const emailTakenByOtherUser = async (email, user_id) => {
  const [rows] = await db.promise().query(
    "select user_id from `User` where email=? and user_id<>?",
    [email, user_id]
  );
  return rows.length > 0;
};

const updateUserAccount = async (user_id, { name, email, phone_no }) => {
  await db.promise().query(
    "update `User` set name=?, email=?, phone_no=? where user_id=?",
    [name, email, phone_no, user_id]
  );
};

const updateUserPasswordHash = async (user_id, password_hash) => {
  await db.promise().query("update `User` set password_hash=? where user_id=?", [
    password_hash,
    user_id,
  ]);
};

module.exports = {
  findUserByIdentifier,
  createUser,
  emailTakenByOtherUser,
  updateUserAccount,
  updateUserPasswordHash,
};