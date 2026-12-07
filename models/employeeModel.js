// const mongoose = require("mongoose")
import mongoose,{Schema,SchemaTypes} from "mongoose"
// const {Schema,SchemaTypes} = require("mongoose")

const employeeSchema = new Schema({
  
  employee_number: SchemaTypes.String,
  first_name: SchemaTypes.String,
  last_name: SchemaTypes.String,
  email: SchemaTypes.String,
  phone: SchemaTypes.String,
  job_title: SchemaTypes.String,
  department_id: {type: Schema.Types.ObjectId,ref:"departments"},
  manager_id: {type:SchemaTypes.ObjectId, ref:"employees"},
  salary: Schema.Types.Number,
  hire_date: Schema.Types.Date,
  is_active: SchemaTypes.Boolean,
  address: {
    street: Schema.Types.String,
    city: Schema.Types.String,
    state: Schema.Types.String,
    zip: Schema.Types.String,
    country: Schema.Types.String,
    landmark:Schema.Types.String
  },
  skills: []

})

export const EmployeeModel = mongoose.model('employees',employeeSchema)