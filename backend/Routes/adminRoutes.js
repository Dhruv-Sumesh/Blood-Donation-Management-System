const express = require("express");
const router = express.Router();
const authMiddleWare = require("../middleware/authMiddleWare");
const roleMiddleware = require("../middleware/roleMiddleWare");
const {
  overviewRoute,
  usersRoute,
  hospitalsRoute,
  bloodBanksRoute,
} = require("../controllers/adminControllers");

router.get("/overview", authMiddleWare, roleMiddleware("ADM"), overviewRoute);
router.get("/users", authMiddleWare, roleMiddleware("ADM"), usersRoute);
router.get("/hospitals", authMiddleWare, roleMiddleware("ADM"), hospitalsRoute);
router.get("/blood-banks", authMiddleWare, roleMiddleware("ADM"), bloodBanksRoute);

module.exports = router;
