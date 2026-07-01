const Post = require("../models/Post");
const Task = require("../models/Task");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const SECRET = process.env.JWT_SECRET || "your_secret_key";

// Auth middleware (currently not used by routes, but kept for future use)
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "NO token" });
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

const roleMiddleware = (role) => (req, res, next) => {
  if (req.user.role !== role) {
    return res.status(403).json({ msg: "Access denied" });
  }
  next();
};


// Post routes
exports.createPost = async (req, res) => {
  try {
    const { title, content, assignedUser } = req.body;
    const newPost = new Post({ title, content, assignedUser });
    await newPost.save();
    res.json({ msg: "Post created successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Failed to create post", err });
  }
};

// Task routes
exports.createTask = async (req, res) => {
  const { title, description, assignedTo } = req.body;
  try {
    const task = new Task({ title, description, assignedTo });
    await task.save();
    res.json({ msg: "Task created successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Failed to create task", err });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignedTo", "name email");
    res.json({ tasks });
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch tasks", err });
  }
};

exports.completeTask = async (req, res) => {
  const { id } = req.params;
  try {
    const task = await Task.findByIdAndUpdate(id, { completed: true }, { new: true });
    if (!task) return res.status(404).json({ msg: "Task not found" });
    res.json({ msg: "Task marked as completed", task });
  } catch (err) {
    res.status(500).json({ msg: "Failed to complete task", err });
  }
};

exports.taskCompletedBy = async (req, res) => {
  try {
    const completedTasks = await Task.find({ completed: true }).populate(
      "assignedTo",
      "name email"
    );

    const taskCompletedBy = completedTasks.map((task) => ({
      title: task.title,
      content: task.description,
      assignedBy: task.assignedTo?.name,
    }));

    res.json({ taskCompletedBy });
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch task completed by", err });
  }
};

exports.getCompletedTasks = async (req, res) => {
  try {
    const completedTasks = await Task.find({ completed: true }).populate(
      "assignedTo",
      "name email"
    );
    res.json({ completedTasks });
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch completed tasks", err });
  }
};

// User routes
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashed,
      role: role || "user",
    });

    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, SECRET, {
      expiresIn: "1h",
    });

    res.status(201).json({ token, role: user.role, name: user.name });
  } catch (error) {
    console.error("REGISTER_ERROR:", error);
    res.status(500).json({ msg: "Registration failed", error: error?.message || error });
  }
};


exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user._id, role: user.role }, SECRET, {
      expiresIn: "1h",
    });

    res.json({ token, role: user.role, name: user.name });
  } catch (error) {
    res.status(500).json({ msg: "Login failed", error });
  }
};

exports.getUserData = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }, "-password");
    res.json({ users });
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch user data", err });
  }
};

// Generic post-by-id route
exports.getById = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ msg: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch post", err });
  }
};


