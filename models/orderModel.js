const mongoose = require("mongoose");
const { Schema } = mongoose;

const orderSchema = new Schema({
  order_number: String,
  customer_id: { type: Schema.Types.ObjectId, ref: "customers" },
  handled_by: { type: Schema.Types.ObjectId, ref: "employees" },
  project_id: { type: Schema.Types.ObjectId, ref: "projects" },
  items: [
    {
      _id:false,
      product_name: String,
      unit_price: Number,
      quantity: Number,
      line_total: Number
    }
  ],
  total_amount: Number,
  currency: String,
  order_date: Date,
  status: String
});

const OrderModel = mongoose.model("orders", orderSchema);

module.exports = { OrderModel };
