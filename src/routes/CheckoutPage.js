const express = require("express");
const { checkout ,createOrder} = require("../controllers/checkout-controller");
const router = express.Router();



// GET checkout page
router.get("/:id", checkout);

// POST order
router.post("/:id", createOrder);

module.exports = router;
