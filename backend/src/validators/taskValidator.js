
const { body, validationResult } = require("express-validator");

const validateTask = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });
    }

    next();
};

const taskValidator = [
    body("title")
        .if((value, { req }) => req.method === "POST" || value !== undefined)
        .trim()
        .notEmpty().withMessage("Task title is required")
        .isLength({ max: 100 })
        .withMessage("Task title cannot exceed 100 characters"),

    body("description")
        .optional()
        .isString().withMessage("Description must be text")
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),

    body("status")
        .optional()
        .isIn(["pending", "in-progress", "completed"])
        .withMessage("Invalid task status"),

    body("priority")
        .optional()
        .isIn(["low", "medium", "high"])
        .withMessage("Invalid task priority"),

    body("dueDate")
        .optional({ values: "null" })
        .isISO8601()
        .withMessage("Enter a valid due date"),

    validateTask
];

module.exports = taskValidator;
