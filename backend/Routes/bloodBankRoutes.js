const express = require("express");
const router = express.Router();

const authMiddleWare = require("../middleware/authMiddleWare");
const roleMiddleware = require("../middleware/roleMiddleWare");

const { addDonationRoute } = require("../controllers/bloodBankControllers");
const {
  dashboardRoute,
  inventoryRoute,
  requestsRoute,
  updateStatusRoute,
  donorAppointmentsRoute,
  donorAppointmentStatusRoute,
} = require("../controllers/bloodBankDashboardControllers");

router.post("/add-donation", authMiddleWare, roleMiddleware("BNK"), addDonationRoute);
router.get("/dashboard", authMiddleWare, roleMiddleware("BNK"), dashboardRoute);
router.get("/inventory", authMiddleWare, roleMiddleware("BNK"), inventoryRoute);
router.get("/requests", authMiddleWare, roleMiddleware("BNK"), requestsRoute);
router.post("/requests/:id/status", authMiddleWare, roleMiddleware("BNK"), updateStatusRoute);
router.get("/donor-appointments", authMiddleWare, roleMiddleware("BNK"), donorAppointmentsRoute);
router.post(
  "/donor-appointments/:id/status",
  authMiddleWare,
  roleMiddleware("BNK"),
  donorAppointmentStatusRoute
);

module.exports = router;