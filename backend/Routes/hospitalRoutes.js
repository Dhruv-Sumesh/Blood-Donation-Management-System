const express = require("express");
const router = express.Router();

const authMiddleWare = require("../middleware/authMiddleWare");
const roleMiddleware = require("../middleware/roleMiddleWare");

const {
    dashboardRoute,
    myRequestsRoute,
    newRequestRoute,
    nearbyBanksRoute
} = require("../controllers/hospitalControllers");

router.get('/dashboard', authMiddleWare, roleMiddleware("HSP"), dashboardRoute);
router.post('/request-blood', authMiddleWare, roleMiddleware("HSP"), newRequestRoute);
router.get('/my-requests', authMiddleWare, roleMiddleware("HSP"), myRequestsRoute);
router.get('/nearby-banks', authMiddleWare, roleMiddleware("HSP"), nearbyBanksRoute);

module.exports = router;
