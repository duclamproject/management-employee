const mongoose = require("mongoose");
const employeeSchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    phone: String,
    salary: Number,
    status: String,
    deleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Employee = mongoose.model("Employee", employeeSchema, "employee");
module.exports = Employee;
