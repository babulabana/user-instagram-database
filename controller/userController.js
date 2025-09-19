const userModel = require("../models/userModel");

exports.GetAllUser = async () => {
  try {
    const users = await userModel.find().populate("instagram");
    return {
      status: 200,
      message: "Fetched all users successfully",
      data: users,
    };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
};

exports.CreateUser = async (u) => {
  try {
    const existing = await userModel.findOne({ email: u.email });
    
    if (existing) {
      return {
        status: 400,
        message: `Email "${u.email}" already exists`,
        data: null,
      };
    }

    const newUser = await userModel.create({
      name: u.name,
      email: u.email,
      instagram: u.instagram || [],
    });

    return { status: 201, message: "User created successfully", data: newUser };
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

exports.updateuser = async (id, updateData) => {
  try {
    const updated = await userModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!updated) {
      return { status: 404, message: "User not found", data: null };
    }
    return { status: 200, message: "User updated successfully", data: updated };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
};

exports.deleteuser = async (id) => {
  try {
    const deleted = await userModel.findByIdAndDelete(id);
    if (!deleted) {
      return { status: 404, message: "User not found", data: null };
    }
    return { status: 200, message: "User deleted successfully", data: deleted };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
};

exports.deleteallusers = async () => {
  try {
    const result = await userModel.deleteMany({});
    return {
      status: 200,
      message: "All users deleted successfully",
      data: result,
    };
  } catch (err) {
    return { status: 500, message: err.message, data: null };
  }
};
