const express = require("express");
const router = express.Router();

const { orderReceipt } = require("../services/email");
const { pool } = require("../config/mySql-connection");

const items = [
  { id: 1, name: "shirt", price: 1500 },
  { id: 2, name: "pant", price: 2500 },
  { id: 3, name: "shoes", price: 3000 },
];

// GET checkout page
router.get("/:id", (req, res) => {
  const item = items.find((i) => i.id == req.params.id);
  if (!item) return res.status(404).send("Item not found");
  res.render("checkout", { item });
});

// POST order
router.post("/:id", async (req, res) => {
  try {
    const item = items.find((i) => i.id == req.params.id);
    if (!item) return res.status(404).send("Item not found");

    const { customer_name, customer_email, address, phone } = req.body;

    if (!customer_name || !customer_email || !address || !phone) {
      return res.status(400).send("All customer details are required");
    }

    await pool.query(
      `INSERT INTO orders
        (customer_name, customer_email, address, phone, item_name, item_price)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [customer_name, customer_email, address, phone, item.name, item.price]
    );

    const emailSent = await orderReceipt(
      customer_name,
      customer_email,
      address,
      phone,
      item.name,
      item.price
    );

    return res.status(201).render("success", {
      customer_name,
      customer_email,
      item,
      emailSent,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Something went wrong");
  }
});

module.exports = router;
