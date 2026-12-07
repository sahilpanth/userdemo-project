// const mongoose = require("mongoose")
import mongoose,{Schema,SchemaTypes} from "mongoose"
// const {Schema,SchemaTypes} = require("mongoose")

const departmentSchema = new Schema({
  name: Schema.Types.String,
  code: Schema.Types.String,
  budget: Schema.Types.Number,
  location: Schema.Types.String,
  created_at: Schema.Types.Date
})

export const DepartmentModel = mongoose.model('departments',departmentSchema)