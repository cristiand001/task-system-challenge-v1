import { v4 as uuidv4 } from "uuid";
import {
  Task,
  TaskStatus,
  CreateTaskDTO,
  UpdateTaskDTO,
  TaskResponse,
  TaskEstimates,
  PaginationParams,
} from "../types/task.types";

export class TaskService {
  private tasks: Map<string, Task> = new Map();

  createTask(dto: CreateTaskDTO): Task {
    const task: Task = {
      id: uuidv4(),
      title: dto.title,
      description: dto.description,
      priority: dto.priority,
      status: dto.status || TaskStatus.BACKLOG,
      estimate: dto.estimate,
      subtasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (dto.parentId) {
      const parent = this.findTaskById(dto.parentId);
      if (!parent) {
        throw new Error(`Parent task with id ${dto.parentId} not found`);
      }
      parent.subtasks.push(task);
      parent.updatedAt = new Date();
    } else {
      this.tasks.set(task.id, task);
    }

    return task;
  }

  getAllTasks(params?: PaginationParams): {
    tasks: TaskResponse[];
    total: number;
    page: number;
    totalPages: number;
  } {
    let taskList = Array.from(this.tasks.values());

    if (params?.status) {
      taskList = taskList.filter((t) => t.status === params.status);
    }
    if (params?.priority) {
      taskList = taskList.filter((t) => t.priority === params.priority);
    }

    if (params?.sortBy) {
      taskList.sort((a, b) => {
        const aVal = a[params.sortBy!];
        const bVal = b[params.sortBy!];
        const order = params.sortOrder === "desc" ? -1 : 1;

        if (aVal === undefined && bVal === undefined) return 0;
        if (aVal === undefined) return 1 * order;
        if (bVal === undefined) return -1 * order;
        if (aVal < bVal) return -1 * order;
        if (aVal > bVal) return 1 * order;
        return 0;
      });
    }

    const total = taskList.length;
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedTasks = taskList.slice(startIndex, endIndex);
    const taskResponses = paginatedTasks.map((t) => this.toTaskResponse(t));

    return {
      tasks: taskResponses,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  getTaskById(id: string): TaskResponse {
    const task = this.findTaskById(id);
    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }
    return this.toTaskResponse(task);
  }

  updateTask(id: string, dto: UpdateTaskDTO): TaskResponse {
    const task = this.findTaskById(id);
    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    if (dto.priority !== undefined) task.priority = dto.priority;
    if (dto.status !== undefined) task.status = dto.status;
    if (dto.estimate !== undefined) {
      if (dto.estimate < 0) {
        throw new Error("Estimate must be a non-negative number");
      }
      task.estimate = dto.estimate;
    }

    task.updatedAt = new Date();
    return this.toTaskResponse(task);
  }

  deleteTask(id: string): void {
    const task = this.tasks.get(id);
    if (task) {
      this.tasks.delete(id);
      return;
    }

    // Search in subtasks
    for (const parent of this.tasks.values()) {
      if (this.deleteSubtask(parent, id)) {
        parent.updatedAt = new Date();
        return;
      }
    }

    throw new Error(`Task with id ${id} not found`);
  }

  private deleteSubtask(parent: Task, id: string): boolean {
    const index = parent.subtasks.findIndex((st) => st.id === id);
    if (index !== -1) {
      parent.subtasks.splice(index, 1);
      return true;
    }

    for (const subtask of parent.subtasks) {
      if (this.deleteSubtask(subtask, id)) {
        return true;
      }
    }

    return false;
  }

  private findTaskById(id: string): Task | null {
    const task = this.tasks.get(id);
    if (task) return task;

    for (const parent of this.tasks.values()) {
      const found = this.findInSubtasks(parent, id);
      if (found) return found;
    }

    return null;
  }

  private findInSubtasks(parent: Task, id: string): Task | null {
    for (const subtask of parent.subtasks) {
      if (subtask.id === id) return subtask;
      const found = this.findInSubtasks(subtask, id);
      if (found) return found;
    }
    return null;
  }

  private toTaskResponse(task: Task): TaskResponse {
    return {
      ...task,
      subtasks: task.subtasks.map((st) => this.toTaskResponse(st)),
      estimates: this.calculateEstimates(task),
    };
  }

  private calculateEstimates(task: Task): TaskEstimates {
    let pending = 0;
    let inProgress = 0;
    let total = 0;

    if (task.estimate) {
      total += task.estimate;
      if (
        task.status === TaskStatus.BACKLOG ||
        task.status === TaskStatus.UNSTARTED
      ) {
        pending += task.estimate;
      } else if (task.status === TaskStatus.STARTED) {
        inProgress += task.estimate;
      }
    }

    for (const subtask of task.subtasks) {
      const subEstimates = this.calculateEstimates(subtask);
      pending += subEstimates.pending;
      inProgress += subEstimates.inProgress;
      total += subEstimates.total;
    }

    return { pending, inProgress, total };
  }
}
