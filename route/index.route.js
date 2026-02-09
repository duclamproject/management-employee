const employeeRouter = require("./employee.route");
module.exports = (app) => {
  app.use("/employees", employeeRouter);
};
