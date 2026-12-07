const mongoose = require("mongoose")

const {Schema,SchemaTypes} = require("mongoose")

const customerSchema = new Schema({
  customer_code: SchemaTypes.String,
  company_name: SchemaTypes.String,
  contact_name: SchemaTypes.String,
  email: SchemaTypes.String,
  phone: SchemaTypes.String,
  industry: SchemaTypes.String,
  assigned_rep_id: {type: SchemaTypes.ObjectId,ref:"employees"},
  address: {
    street: SchemaTypes.String,
    city: SchemaTypes.String,
    state: SchemaTypes.String,
    zip: SchemaTypes.String,
    country: SchemaTypes.String
  },
  signed_date: SchemaTypes.Date(),
  status: Schema.Types.String
})

export const CustomerModel = mongoose.model('customers',customerSchema)