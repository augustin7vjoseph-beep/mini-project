const mongoose = require("mongoose");
//=====user model====
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: { type: String, default: "user" }//user or admin
});

const User = mongoose.model("User", userSchema);

module.exports = User;