const mongoose = require("mongoose");

const connection = mongoose
  .connect("mongodb://localhost:27017/mowebdemo")
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => console.error(" MongoDB connection failed:", err));
   
   module.exports = connection;
