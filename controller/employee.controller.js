const { model } = require("mongoose");
const Employee = require("../models/employee.model");
module.exports.index = async (req, res) => {
  const find = {
    deleted: false,
  };
  const employees = await Employee.find(find);
  //   console.log(employees);

  res.json({ data: employees });
};

module.exports.getById = async (req, res) => {
  const id = req.params.id;
  console.log(id);

  const find = {
    _id: id,
    deleted: false,
  };
  const employee = await Employee.findOne(find);

  res.json({ employee: employee });
};

module.exports.create = async (req, res) => {
  console.log(req.body);
  const employee = new Employee(req.body);
  await employee.save();
  res.json({ message: "Employee created successfully", employee: employee });
};

module.exports.delete = async (req, res) => {
  const id = req.params.id;
  const find = { _id: id, deleted: false };
  const update = { deleted: true };
  await Employee.findOneAndUpdate(find, update);
  //   await Employee.updateOne({ _id: id }, { deleted: true });
  res.json({ message: "Employee deleted successfully" });
};

module.exports.update = async (req, res) => {
  const id = req.params.id;
  console.log(req.body);
  const find = { _id: id, deleted: false };
  const update = req.body;
  await Employee.findOneAndUpdate(find, update);
  //   await Employee.updateOne({ _id: id }, req.body);
  res.json({ message: "Employee updated successfully" });
};
