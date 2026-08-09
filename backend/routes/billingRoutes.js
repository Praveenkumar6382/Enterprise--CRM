const express = require("express");

const router = express.Router();

const {
 createOrder,
 verifyPayment,
 currentSubscription
}
=
require("../controllers/billingController");

const protect =
require("../middleware/authMiddleware");

router.post(
 "/create-order",
 protect,
 createOrder
);

router.post(
 "/verify",
 protect,
 verifyPayment
);

router.get(
 "/current",
 protect,
 currentSubscription
);

module.exports = router;