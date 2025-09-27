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

export type TaskEstimates = {
  pending: number;
  inProgress: number;
  total: number;
};

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority?: TaskPriority;
  status: TaskStatus;
  estimate?: number;
  subtasks: Task[];
  createdAt: string;
  updatedAt: string;
  estimates: TaskEstimates;
};

export type CreateTaskDTO = {
  title: string;
  description?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  estimate?: number;
  parentId?: string;
};

export type UpdateTaskDTO = {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  estimate?: number;
};
