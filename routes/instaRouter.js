const express = require("express");
const router = express.Router();
const instaController = require("../controller/instaController");

router.get("/", async (req, res) => {
  const result = await instaController.getAllAccount();
  res.send(result);
});

router.post("/", async (req, res) => {
  const result = await instaController.createInsta(req.body);
  res.send(result);
});

router.put("/update/:id", async (req, res) => {
  const result = await instaController.updateAccount(req.params.id, req.body);
  res.send(result);
});

router.delete("/delete/:id", async (req, res) => {
  const result = await instaController.deleteAccount(req.params.id);
  res.send(result);
});

module.exports = router;
