const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
require("dotenv").config();
const database = require("./config/database");
database.connect();
dotenv.config();
const app = express();
const port = process.env.PORT;
const routes = require("./route/index.route");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: false }));

routes(app);
app.listen(port, () => {
  console.log(`Employee service is running on port ${port}`);
});
