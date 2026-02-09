const express = require("express");
const router = express.Router();
const controller = require("../controller/employee.controller");
router.get("/", controller.index);
router.get("/:id", controller.getById);
router.post("/create", controller.create);
router.get("/delete/:id", controller.delete);
router.patch("/update/:id", controller.update);

module.exports = router;
