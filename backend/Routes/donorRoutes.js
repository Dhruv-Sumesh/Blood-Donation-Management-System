const express = require("express");
const router = express.Router();

const authMiddleWare = require("../middleware/authMiddleWare");
const roleMiddleware = require("../middleware/roleMiddleWare");

const { donorProfileRoute, historyRoute, lastDonationRoute } = require("../controllers/donorControllers");
const {
  listBanks,
  bookAppointment,
  listMyAppointments,
  cancelMyAppointment,
} = require("../controllers/donorAppointmentControllers");


// Base route (optional test)
router.get(
    '/',
    authMiddleWare,
    roleMiddleware("DNR"),
    (req, res) => {
        res.json({ message: "Donor route working", success: true });
    }
);

// Profile route
router.get('/profile',authMiddleWare,roleMiddleware("DNR"),donorProfileRoute);

router.get('/history',authMiddleWare,roleMiddleware("DNR"),historyRoute);

router.get('/lastdt',authMiddleWare,roleMiddleware("DNR"),lastDonationRoute);

router.get("/blood-banks", authMiddleWare, roleMiddleware("DNR"), listBanks);
router.get("/appointments", authMiddleWare, roleMiddleware("DNR"), listMyAppointments);
router.post("/appointments", authMiddleWare, roleMiddleware("DNR"), bookAppointment);
router.post("/appointments/:id/cancel", authMiddleWare, roleMiddleware("DNR"), cancelMyAppointment);

module.exports = router;