const express = require("express");
const router = express.Router();
const authMiddleWare = require("../middleware/authMiddleWare");
const { getAccount, updateAccount } = require("../controllers/userAccountControllers");

router.get("/account", authMiddleWare, getAccount);
router.put("/account", authMiddleWare, updateAccount);

module.exports = router;
