export enum TaskStatus {
  BACKLOG = "Backlog",
  UNSTARTED = "Unstarted",
  STARTED = "Started",
  COMPLETED = "Completed",
  CANCELED = "Canceled",
}

export enum TaskPriority {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  URGENT = "Urgent",
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority?: TaskPriority;
  status: TaskStatus;
  estimate?: number;
  subtasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskEstimates {
  pending: number;
  inProgress: number;
  total: number;
}

export interface CreateTaskDTO {
  title: string;
  description?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  estimate?: number;
  parentId?: string;
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  estimate?: number;
}

export interface TaskResponse extends Omit<Task, "subtasks"> {
  subtasks: TaskResponse[];
  estimates: TaskEstimates;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: "createdAt" | "updatedAt" | "priority" | "status";
  sortOrder?: "asc" | "desc";
  status?: TaskStatus;
  priority?: TaskPriority;
}
