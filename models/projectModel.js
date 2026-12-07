const mongoose = require("mongoose")

const {Schema,SchemaTypes} = require("mongoose")

const projectSchema = new Schema({
  name: SchemaTypes.String,
  description: SchemaTypes.String,
  department_id: {type: SchemaTypes.ObjectId,ref:"departments"},
  lead_employee_id: {type: Schema.Types.ObjectId,ref:"employees"},
  customer_id: {type:SchemaTypes.ObjectId,ref:"customers"},
  member_ids: [
    {type:SchemaTypes.ObjectId,ref:"employees"}
  ],
  status: SchemaTypes.String,
  budget: Double(),
  start_date: SchemaTypes.Date(),
  end_date: SchemaTypes.Date()
})

export const ProjectModel = mongoose.model('projects',projectSchema)