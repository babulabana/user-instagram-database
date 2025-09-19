const instaModel = require("../models/instaModel");

exports.getAllAccount = async () => {
  try {
    const accounts = await instaModel.find({});
    return { status: 200, message: "Fetched successfully", data: accounts };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
}

exports.createInsta = async (i) => {
  try {
    const existing = await instaModel.findOne({ username: i.username });
    if (existing) {
      return {
        status: 409,
        message: `Username "${i.username}" already exists`,
        data: null,
      };
    }

    const newAccount = await instaModel.create({
      username: i.username,
      followers: i.followers,
      following: i.following,
    });

    return {
      status: 201,
      message: "Account created successfully",
      data: newAccount,
    };
  } catch (err) {
    if (err.name === "ValidationError") {
      return {
        status: 400,
        message: Object.values(err.errors)
          .map((e) => e.message)
          .join(", "),
        data: null,
      };
    }
    return { status: 500, message: err.message, data: null };
  }
};

exports.updateAccount = async (id, updateData) => {
  try {
    const updated = await instaModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!updated) {
      return {
        status: 404,
        message: "Instagram account not found",
        data: null,
      };
    }
    return {
      status: 200,
      message: "Account updated successfully",
      data: updated,
    };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
};

exports.deleteAccount = async (id) => {
  try {
    const deleted = await instaModel.findByIdAndDelete(id);
    if (!deleted) {
      return {
        status: 404,
        message: "Instagram account not found",
        data: null,
      };
    }
    return {
      status: 200,
      message: "Account deleted successfully",
      data: deleted,
    };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
};
