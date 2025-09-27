import { Task, TaskStatus, TaskPriority } from "../types/task";
import {
  CheckCircle2,
  Clock,
  Play,
  XCircle,
  Circle,
  ArrowRight,
} from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
}

const statusIcons = {
  [TaskStatus.BACKLOG]: (
    <Circle className="w-4 h-4 text-gray-400 dark:text-gray-500" />
  ),
  [TaskStatus.UNSTARTED]: (
    <Circle className="w-4 h-4 text-blue-500 dark:text-blue-400" />
  ),
  [TaskStatus.STARTED]: (
    <Play className="w-4 h-4 text-amber-500 dark:text-amber-400" />
  ),
  [TaskStatus.COMPLETED]: (
    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
  ),
  [TaskStatus.CANCELED]: (
    <XCircle className="w-4 h-4 text-red-500 dark:text-red-400" />
  ),
};

const priorityColors = {
  [TaskPriority.LOW]:
    "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600",
  [TaskPriority.MEDIUM]:
    "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700",
  [TaskPriority.HIGH]:
    "bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-700",
  [TaskPriority.URGENT]:
    "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700",
};

const statusColors = {
  [TaskStatus.BACKLOG]: "text-gray-600 dark:text-gray-400",
  [TaskStatus.UNSTARTED]: "text-blue-600 dark:text-blue-400",
  [TaskStatus.STARTED]: "text-amber-600 dark:text-amber-400",
  [TaskStatus.COMPLETED]: "text-emerald-600 dark:text-emerald-400",
  [TaskStatus.CANCELED]: "text-red-600 dark:text-red-400",
};

export const TaskList = ({ tasks, onSelectTask }: TaskListProps) => {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          onClick={() => onSelectTask(task)}
          className="group glass rounded-2xl p-6 card-shadow hover:card-shadow-lg transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-blue-700 transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4 flex-1">
              <div className="mt-1 p-2 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-xl">
                {statusIcons[task.status]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg">
                    {task.title}
                  </h3>
                  {task.priority && (
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        priorityColors[task.priority]
                      }`}
                    >
                      {task.priority}
                    </span>
                  )}
                </div>
                {task.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                    {task.description}
                  </p>
                )}
                <div className="flex items-center gap-4 mt-3">
                  <span
                    className={`text-sm font-medium ${
                      statusColors[task.status]
                    }`}
                  >
                    {task.status}
                  </span>
                  {task.estimate && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700/50 px-3 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5" />
                      {task.estimate}h
                    </span>
                  )}
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
          </div>

          {task.estimates.total > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Pending:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {task.estimates.pending}h
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    In Progress:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {task.estimates.inProgress}h
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Total:
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {task.estimates.total}h
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
