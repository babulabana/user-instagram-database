const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

router.get("/", async (req, res) => {
  const result = await userController.GetAllUser();
  res.send(result);
});

router.post("/", async (req, res) => {
  const result = await userController.CreateUser(req.body);
  res.send(result);
});

router.put("/update/:id", async (req, res) => {
  const result = await userController.updateuser(req.params.id, req.body);
  res.send(result);
});

router.delete("/delete/:id", async (req, res) => {
  const result = await userController.deleteuser(req.params.id);
  res.send(result);
});

router.delete("/delete/", async (req, res) => {
  const result = await userController.deleteallusers();
  res.send(result);
});

module.exports = router;
