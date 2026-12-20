const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const items = [
  { id: 1, name: "shirt", price: 1500 },
  { id: 2, name: "pant", price: 2500 },
  { id: 3, name: "shoes", price: 3000 },
];

const checkoutRouter = require("./routes/CheckoutPage");

app.get("/", (req, res) => {
  res.render("home", { items });
});

app.use("/checkout", checkoutRouter);

module.exports = app;
