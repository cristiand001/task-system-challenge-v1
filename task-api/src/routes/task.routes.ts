import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { TaskService } from "../services/task.service";

const router = Router();
const taskService = new TaskService();
const taskController = new TaskController(taskService);

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 * @body    { title, description?, priority?, status?, estimate?, parentId? }
 */
router.post("/", taskController.createTask);

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks with pagination, filtering and sorting
 * @query   page, limit, sortBy, sortOrder, status, priority
 */
router.get("/", taskController.getAllTasks);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get task by ID
 */
router.get("/:id", taskController.getTaskById);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update task
 * @body    { title?, description?, priority?, status?, estimate? }
 */
router.put("/:id", taskController.updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete task
 */
router.delete("/:id", taskController.deleteTask);

export default router;
