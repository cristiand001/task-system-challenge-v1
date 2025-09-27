import { Request, Response } from "express";
import { TaskService } from "../services/task.service";
import {
  CreateTaskDTO,
  UpdateTaskDTO,
  TaskStatus,
  TaskPriority,
} from "../types/task.types";

export class TaskController {
  constructor(private taskService: TaskService) {}

  createTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const dto: CreateTaskDTO = req.body;

      if (!dto.title || dto.title.trim() === "") {
        res.status(400).json({ error: "Title is required" });
        return;
      }

      if (dto.estimate !== undefined && dto.estimate < 0) {
        res.status(400).json({ error: "Estimate must be non-negative" });
        return;
      }

      const task = this.taskService.createTask(dto);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getAllTasks = async (req: Request, res: Response): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const sortBy = req.query.sortBy as any;
      const sortOrder = req.query.sortOrder as "asc" | "desc";
      const status = req.query.status as TaskStatus;
      const priority = req.query.priority as TaskPriority;

      const result = this.taskService.getAllTasks({
        page,
        limit,
        sortBy,
        sortOrder,
        status,
        priority,
      });

      res.json(result);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  getTaskById = async (req: Request, res: Response): Promise<void> => {
    try {
      const task = this.taskService.getTaskById(req.params.id);
      res.json(task);
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };

  updateTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const dto: UpdateTaskDTO = req.body;

      if (dto.estimate !== undefined && dto.estimate < 0) {
        res.status(400).json({ error: "Estimate must be non-negative" });
        return;
      }

      const task = this.taskService.updateTask(req.params.id, dto);
      res.json(task);
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };

  deleteTask = async (req: Request, res: Response): Promise<void> => {
    try {
      this.taskService.deleteTask(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };
}
