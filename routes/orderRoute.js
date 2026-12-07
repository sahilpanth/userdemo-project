const express = require("express");
const orderRouter = express.Router();
const {
  getOrders,changeOrders,getEmployee,changeEmployee
} = require("../controllers/orderController");


orderRouter.get("/getorder", getOrders);
orderRouter.get("/changeorder", changeOrders);
orderRouter.get("/getemployee", getEmployee);
orderRouter.get("/changeemployee", changeEmployee);

module.exports = orderRouter;
