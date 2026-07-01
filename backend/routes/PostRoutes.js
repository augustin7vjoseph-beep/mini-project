const express = require("express");
const router = express.Router();
const controllers = require("../controllers/PostController");




// Auth routes
router.post("/register", controllers.register);
router.post("/login", controllers.login);

// Post routes
router.post("/", controllers.createPost);

// Task routes
router.post("/tasks", controllers.createTask);
router.get("/tasks", controllers.getTasks);
router.post("/tasks/:id/complete", controllers.completeTask);
router.get("/taskcompletedby", controllers.taskCompletedBy);
router.get("/completed-tasks", controllers.getCompletedTasks);

// User routes
router.get("/users", controllers.getUserData);

// /:id must be LAST to avoid swallowing other routes
router.get("/:id", controllers.getById);

module.exports = router;
