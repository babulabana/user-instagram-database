const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  username: {
    type: String,
    require: true,
    unique: true,
    trim: true,
  },

  followers: {
    type: Number,
    default: 0,
  },

  following: {
    type: Number,
    default: 0,
  },
});

const instaModel = mongoose.model("instagram", schema);
module.exports = instaModel;
