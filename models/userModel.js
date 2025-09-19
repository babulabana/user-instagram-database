const { request } = require("express");
const mongoose = require("mongoose");

const Schema = new mongoose.Schema({
  name: {
    type: String,
    require: [true, "name is require"],
    match: [
      /^[A-Za-z' -]+$/,
      "Name can only contain letters, spaces, apostrophes, or hyphens",
    ],
    trim: true,
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    unique: true,
    lowercase: true,

    match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email format"],
  },

  instagram: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "instagram",
    },
  ],
});
const userModel = mongoose.model("singleuser", Schema);
module.exports = userModel;
