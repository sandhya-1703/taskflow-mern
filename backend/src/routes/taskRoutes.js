
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const taskValidator = require("../validators/taskValidator");

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

router.use(protect);

router.route("/")
    .post(taskValidator, createTask)
    .get(getTasks);

router.route("/:id")
    .get(getTaskById)
    .put(taskValidator, updateTask)
    .delete(deleteTask);

module.exports = router;
